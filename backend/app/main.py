import logging
import json
from datetime import datetime, timezone
from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional

from .models import (
    SubmissionRequest, SubmissionResponse,
    FollowUpRequest, FollowUpResponse,
    ReviewAction
)
from .timestamp import canonical_payload, get_rfc3161_timestamp
from .bq_client import (
    generate_submission_id, generate_followup_id, generate_response_code,
    write_submission, write_followup, write_review_log,
    lookup_submission_by_response_code, get_pending_queue, update_review_state
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Foremark API",
    description="Precognitive experience intake — The Synexis Project",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Tighten to foremark.synexisproject.org post-launch
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Health ────────────────────────────────────────────────────────────────────

@app.get("/health")
def health():
    return {"status": "ok", "service": "foremark-api", "version": "0.1.0"}


# ── Submit ────────────────────────────────────────────────────────────────────

@app.post("/submit", response_model=SubmissionResponse)
def submit(request: SubmissionRequest):
    # Validate consent
    if not request.consent_given:
        raise HTTPException(status_code=400, detail="Consent is required to submit.")

    # Validate narrative
    if not request.narrative_text or len(request.narrative_text.strip()) < 20:
        raise HTTPException(status_code=400,
            detail="Please provide a narrative description of at least 20 characters.")

    # Generate IDs
    submission_id = generate_submission_id()
    response_code = generate_response_code()
    consent_timestamp = datetime.now(timezone.utc).isoformat()

    # Build canonical payload for timestamping
    payload_dict = request.model_dump()
    payload_dict["submission_id"] = submission_id
    payload_dict["response_code"] = response_code
    payload_bytes = canonical_payload(payload_dict)

    # Get RFC 3161 timestamp — this is the scientific core
    logger.info(f"Requesting RFC 3161 timestamp for submission {submission_id}")
    ts_fields = get_rfc3161_timestamp(payload_bytes)
    logger.info(f"Timestamp result: verified={ts_fields['ts_verified']} utc={ts_fields['ts_utc']}")

    # Write to BigQuery
    success = write_submission(
        submission_id=submission_id,
        response_code=response_code,
        payload=payload_dict,
        ts_fields=ts_fields,
        consent_timestamp=consent_timestamp,
    )

    if not success:
        raise HTTPException(status_code=500,
            detail="Submission could not be saved. Please try again.")

    logger.info(f"Submission saved: {response_code} | {submission_id}")

    return SubmissionResponse(
        response_code=response_code,
        submission_id=submission_id,
        ts_utc=ts_fields["ts_utc"],
        ts_verified=ts_fields["ts_verified"],
        message=(
            "Your experience has been recorded and cryptographically timestamped. "
            f"Your response code is {response_code}. "
            "Please save this code — you will need it to submit a follow-up if a related event occurs."
        )
    )


# ── Verify response code (for follow-up form) ─────────────────────────────────

@app.get("/verify/{response_code}")
def verify_response_code(response_code: str):
    record = lookup_submission_by_response_code(response_code)
    if not record:
        raise HTTPException(status_code=404,
            detail="Response code not found. Please check and try again.")
    return {
        "valid": True,
        "submission_id": record["submission_id"],
        "submitted_at_utc": record["submitted_at_utc"],
    }


# ── Follow-up ─────────────────────────────────────────────────────────────────

@app.post("/followup", response_model=FollowUpResponse)
def followup(request: FollowUpRequest):
    # Validate response code
    record = lookup_submission_by_response_code(request.response_code)
    if not record:
        raise HTTPException(status_code=404,
            detail="Response code not found. Please check and try again.")

    submission_id = record["submission_id"]
    followup_id = generate_followup_id()

    # Build canonical payload for T2 timestamp
    payload_dict = request.model_dump()
    payload_dict["followup_id"] = followup_id
    payload_dict["submission_id"] = submission_id
    payload_bytes = canonical_payload(payload_dict)

    # Get RFC 3161 T2 timestamp
    logger.info(f"Requesting RFC 3161 T2 timestamp for followup {followup_id}")
    ts_fields = get_rfc3161_timestamp(payload_bytes)

    # Write to BigQuery
    success = write_followup(
        followup_id=followup_id,
        submission_id=submission_id,
        response_code=request.response_code,
        payload=payload_dict,
        ts_fields=ts_fields,
    )

    if not success:
        raise HTTPException(status_code=500,
            detail="Follow-up could not be saved. Please try again.")

    logger.info(f"Follow-up saved: {followup_id} linked to {submission_id}")

    return FollowUpResponse(
        followup_id=followup_id,
        submission_id=submission_id,
        ts_utc=ts_fields["ts_utc"],
        ts_verified=ts_fields["ts_verified"],
        message=(
            "Your follow-up has been recorded and timestamped. "
            "The T1 (original submission) → T2 (event linkage) provenance chain is now complete."
        )
    )


# ── Admin: review queue ───────────────────────────────────────────────────────

@app.get("/admin/queue")
def get_queue(x_reviewer_id: Optional[str] = Header(None)):
    if not x_reviewer_id:
        raise HTTPException(status_code=401, detail="X-Reviewer-Id header required.")
    queue = get_pending_queue(limit=50)
    return {"pending": len(queue), "submissions": queue}


@app.patch("/admin/review/{submission_id}")
def review_submission(submission_id: str, action: ReviewAction,
                      x_reviewer_id: Optional[str] = Header(None)):
    if not x_reviewer_id:
        raise HTTPException(status_code=401, detail="X-Reviewer-Id header required.")

    valid_actions = {"APPROVED", "REJECTED", "FLAGGED", "NEEDS_INFO"}
    if action.action not in valid_actions:
        raise HTTPException(status_code=400,
            detail=f"Action must be one of: {valid_actions}")

    update_review_state(
        submission_id=submission_id,
        action=action.action,
        reviewer_id=x_reviewer_id,
        rejection_reason=action.rejection_reason,
        notes=action.notes,
    )

    write_review_log(
        submission_id=submission_id,
        followup_id=None,
        reviewer_id=x_reviewer_id,
        action=action.action,
        rejection_reason=action.rejection_reason,
        notes=action.notes,
    )

    return {"submission_id": submission_id, "new_state": action.action,
            "reviewer": x_reviewer_id}
