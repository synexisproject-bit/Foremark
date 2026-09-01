import uuid
import random
import string
import logging
from datetime import datetime, timezone
from typing import Optional
from google.cloud import bigquery

logger = logging.getLogger(__name__)

PROJECT_ID = "synexis-foremark"
DATASET_ID = "foremark_intake"
client = bigquery.Client(project=PROJECT_ID)

def generate_submission_id() -> str:
    return str(uuid.uuid4())

def generate_followup_id() -> str:
    return str(uuid.uuid4())

def generate_response_code() -> str:
    """Generate FM-YYYYMM-XXXX format response code."""
    now = datetime.now(timezone.utc)
    month_stamp = now.strftime("%Y%m")
    suffix = ''.join(random.choices(string.ascii_uppercase + string.digits, k=4))
    return f"FM-{month_stamp}-{suffix}"

def write_submission(submission_id: str, response_code: str,
                     payload: dict, ts_fields: dict,
                     consent_timestamp: str) -> bool:
    """Write primary submission record to fm_raw."""
    table_ref = f"{PROJECT_ID}.{DATASET_ID}.fm_raw"

    row = {
        # Core identifiers
        "submission_id": submission_id,
        "response_code": response_code,
        "submitted_at_utc": datetime.now(timezone.utc).isoformat(),
        "source_name": "foremark-web",
        "language_code": payload.get("language_code", "en"),
        # Review queue — starts PENDING
        "review_state": "PENDING",
        "reviewer_id": None,
        "reviewed_at": None,
        "rejection_reason": None,
        "reviewer_notes": None,
        # RFC 3161 timestamp fields
        "ts_hash_sha256": ts_fields.get("ts_hash_sha256"),
        "ts_token_b64": ts_fields.get("ts_token_b64"),
        "ts_tsa_url": ts_fields.get("ts_tsa_url"),
        "ts_utc": ts_fields.get("ts_utc"),
        "ts_verified": ts_fields.get("ts_verified", False),
        "ts_fallback_note": ts_fields.get("ts_fallback_note"),
        # Consent
        "consent_given": payload.get("consent_given", False),
        "consent_timestamp": consent_timestamp,
        # Category
        "experience_category": payload.get("experience_category"),
        "experience_subcategories": payload.get("experience_subcategories") or [],
        # Narrative
        "narrative_text": payload.get("narrative_text"),
        "life_impact_scale": payload.get("life_impact_scale"),
        "manifestation_types": payload.get("manifestation_types") or [],
        "intensity_scale": payload.get("intensity_scale"),
        "concrete_symbolic_scale": payload.get("concrete_symbolic_scale"),
        "certainty_scale": payload.get("certainty_scale"),
        # Experience timing
        "experience_date": str(payload["experience_date"]) if payload.get("experience_date") else None,
        "experience_time": payload.get("experience_time"),
        "experience_timezone": payload.get("experience_timezone"),
        "experience_time_confidence": payload.get("experience_time_confidence"),
        # Submitter location
        "submitter_location_precision": payload.get("submitter_location_precision"),
        "submitter_location_country": payload.get("submitter_location_country"),
        "submitter_location_state": payload.get("submitter_location_state"),
        "submitter_location_city": payload.get("submitter_location_city"),
        # Perceived location
        "perceived_location_type": payload.get("perceived_location_type"),
        "perceived_location_description": payload.get("perceived_location_description"),
        # Event window
        "timeframe_indicated": payload.get("timeframe_indicated"),
        "timeframe_type": payload.get("timeframe_type"),
        "event_occurred": payload.get("event_occurred"),
        "event_description": payload.get("event_description"),
        "event_category": payload.get("event_category"),
        "event_date": str(payload["event_date"]) if payload.get("event_date") else None,
        "event_time": payload.get("event_time"),
        "event_timezone": payload.get("event_timezone"),
        "event_location_precision": payload.get("event_location_precision"),
        "event_location_country": payload.get("event_location_country"),
        "event_location_state": payload.get("event_location_state"),
        "event_location_city": payload.get("event_location_city"),
        "event_anticipated": payload.get("event_anticipated"),
        # Signal anchors
        "impact_types": payload.get("impact_types") or [],
        "perceived_scale": payload.get("perceived_scale"),
        # Verification
        "told_others": payload.get("told_others"),
        "shared_before_event": payload.get("shared_before_event"),
        "witness_count": payload.get("witness_count"),
        "has_documentation": payload.get("has_documentation"),
        "documentation_types": payload.get("documentation_types") or [],
        "consciousness_state": payload.get("consciousness_state"),
        "doc_gcs_uris": [],
        "submission_reason": payload.get("submission_reason"),
        # Demographics
        "age": payload.get("age"),
        "gender": payload.get("gender"),
        "education_years": payload.get("education_years"),
        "country_of_residence": payload.get("country_of_residence"),
        "us_state": payload.get("us_state"),
        "media_use_consent": payload.get("media_use_consent"),
    }

    errors = client.insert_rows_json(table_ref, [row])
    if errors:
        logger.error(f"BigQuery insert errors: {errors}")
        return False
    return True


def write_followup(followup_id: str, submission_id: str,
                   response_code: str, payload: dict,
                   ts_fields: dict) -> bool:
    """Write follow-up record to fm_followups."""
    table_ref = f"{PROJECT_ID}.{DATASET_ID}.fm_followups"

    row = {
        "followup_id": followup_id,
        "submission_id": submission_id,
        "response_code": response_code,
        "submitted_at_utc": datetime.now(timezone.utc).isoformat(),
        "ts_hash_sha256": ts_fields.get("ts_hash_sha256"),
        "ts_token_b64": ts_fields.get("ts_token_b64"),
        "ts_tsa_url": ts_fields.get("ts_tsa_url"),
        "ts_utc": ts_fields.get("ts_utc"),
        "ts_verified": ts_fields.get("ts_verified", False),
        "ts_fallback_note": ts_fields.get("ts_fallback_note"),
        "followup_reason": payload.get("followup_reason"),
        "new_information": payload.get("new_information"),
        "event_now_occurred": payload.get("event_now_occurred"),
        "event_description": payload.get("event_description"),
        "event_date": str(payload["event_date"]) if payload.get("event_date") else None,
        "event_time": payload.get("event_time"),
        "event_timezone": payload.get("event_timezone"),
        "event_location_precision": payload.get("event_location_precision"),
        "match_assessment": payload.get("match_assessment"),
        "has_documentation": payload.get("has_documentation"),
        "documentation_types": payload.get("documentation_types") or [],
        "consciousness_state": payload.get("consciousness_state"),
        "doc_gcs_uris": [],
        "review_state": "PENDING",
        "reviewer_id": None,
        "reviewed_at": None,
        "reviewer_notes": None,
    }

    errors = client.insert_rows_json(table_ref, [row])
    if errors:
        logger.error(f"BigQuery followup insert errors: {errors}")
        return False
    return True


def write_review_log(submission_id: Optional[str], followup_id: Optional[str],
                     reviewer_id: str, action: str,
                     rejection_reason: Optional[str], notes: Optional[str]) -> bool:
    """Append a review action to fm_review_log."""
    table_ref = f"{PROJECT_ID}.{DATASET_ID}.fm_review_log"

    row = {
        "log_id": str(uuid.uuid4()),
        "submission_id": submission_id,
        "followup_id": followup_id,
        "reviewer_id": reviewer_id,
        "action": action,
        "action_timestamp": datetime.now(timezone.utc).isoformat(),
        "rejection_reason": rejection_reason,
        "notes": notes,
    }

    errors = client.insert_rows_json(table_ref, [row])
    if errors:
        logger.error(f"BigQuery review log errors: {errors}")
        return False
    return True


def lookup_submission_by_response_code(response_code: str) -> Optional[dict]:
    """Look up a submission by response code for follow-up validation."""
    query = f"""
        SELECT submission_id, response_code, review_state, submitted_at_utc
        FROM `{PROJECT_ID}.{DATASET_ID}.fm_raw`
        WHERE response_code = @response_code
        LIMIT 1
    """
    job_config = bigquery.QueryJobConfig(
        query_parameters=[
            bigquery.ScalarQueryParameter("response_code", "STRING", response_code)
        ]
    )
    results = list(client.query(query, job_config=job_config).result())
    if results:
        row = results[0]
        return {
            "submission_id": row.submission_id,
            "response_code": row.response_code,
            "review_state": row.review_state,
            "submitted_at_utc": str(row.submitted_at_utc),
        }
    return None


def get_pending_queue(limit: int = 50) -> list:
    """Fetch pending submissions for the review queue."""
    query = f"""
        SELECT submission_id, response_code, submitted_at_utc,
               language_code, experience_category, perceived_scale,
               event_occurred, event_category, review_state,
               ts_verified, ts_utc
        FROM `{PROJECT_ID}.{DATASET_ID}.fm_raw`
        WHERE review_state = 'PENDING'
        ORDER BY submitted_at_utc ASC
        LIMIT @limit
    """
    job_config = bigquery.QueryJobConfig(
        query_parameters=[bigquery.ScalarQueryParameter("limit", "INT64", limit)]
    )
    results = list(client.query(query, job_config=job_config).result())
    return [dict(row) for row in results]


def update_review_state(submission_id: str, action: str,
                        reviewer_id: str, rejection_reason: Optional[str],
                        notes: Optional[str]) -> bool:
    """Update review_state on a submission record."""
    query = f"""
        UPDATE `{PROJECT_ID}.{DATASET_ID}.fm_raw`
        SET review_state = @action,
            reviewer_id = @reviewer_id,
            reviewed_at = CURRENT_TIMESTAMP(),
            rejection_reason = @rejection_reason,
            reviewer_notes = @notes
        WHERE submission_id = @submission_id
    """
    job_config = bigquery.QueryJobConfig(
        query_parameters=[
            bigquery.ScalarQueryParameter("action", "STRING", action),
            bigquery.ScalarQueryParameter("reviewer_id", "STRING", reviewer_id),
            bigquery.ScalarQueryParameter("rejection_reason", "STRING", rejection_reason),
            bigquery.ScalarQueryParameter("notes", "STRING", notes),
            bigquery.ScalarQueryParameter("submission_id", "STRING", submission_id),
        ]
    )
    client.query(query, job_config=job_config).result()
    return True
