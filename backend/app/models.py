from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import date

# ── Submission request model ──────────────────────────────────────────────────

class SubmissionRequest(BaseModel):
    # Consent
    consent_given: bool
    language_code: str = "en"

    # Category
    experience_category: Optional[str] = None
    experience_subcategories: Optional[List[str]] = []

    # Narrative (NAR-1 to NAR-6)
    narrative_text: Optional[str] = None
    life_impact_scale: Optional[int] = None
    manifestation_types: Optional[List[str]] = []
    intensity_scale: Optional[int] = None
    concrete_symbolic_scale: Optional[int] = None
    certainty_scale: Optional[int] = None

    # Experience timing (Q1-Q4)
    experience_date: Optional[date] = None
    experience_time: Optional[str] = None
    experience_timezone: Optional[str] = None
    experience_time_confidence: Optional[str] = None

    # Submitter location (Q5)
    submitter_location_precision: Optional[str] = None
    submitter_location_country: Optional[str] = None
    submitter_location_state: Optional[str] = None
    submitter_location_city: Optional[str] = None

    # Perceived location (Q6)
    perceived_location_type: Optional[str] = None
    perceived_location_description: Optional[str] = None

    # Event window (Q7-Q16)
    timeframe_indicated: Optional[str] = None
    timeframe_type: Optional[str] = None
    event_occurred: Optional[str] = None
    event_description: Optional[str] = None
    event_category: Optional[str] = None
    event_date: Optional[date] = None
    event_time: Optional[str] = None
    event_timezone: Optional[str] = None
    event_location_precision: Optional[str] = None
    event_location_country: Optional[str] = None
    event_location_state: Optional[str] = None
    event_location_city: Optional[str] = None
    event_anticipated: Optional[str] = None

    # Signal anchors (Q17-Q18)
    impact_types: Optional[List[str]] = []
    perceived_scale: Optional[str] = None

    # Verification (VER-1 to VER-7)
    told_others: Optional[str] = None
    shared_before_event: Optional[str] = None
    witness_count: Optional[int] = None
    has_documentation: Optional[str] = None
    documentation_types: Optional[List[str]] = []
    submission_reason: Optional[str] = None

    # Demographics (DEM-1 to DEM-6)
    age: Optional[int] = None
    gender: Optional[str] = None
    education_years: Optional[int] = None
    country_of_residence: Optional[str] = None
    us_state: Optional[str] = None
    media_use_consent: Optional[str] = None


class SubmissionResponse(BaseModel):
    response_code: str
    submission_id: str
    ts_utc: str
    ts_verified: bool
    message: str


# ── Follow-up request model ───────────────────────────────────────────────────

class FollowUpRequest(BaseModel):
    response_code: str
    followup_reason: Optional[str] = None
    new_information: Optional[str] = None
    event_now_occurred: Optional[str] = None
    event_description: Optional[str] = None
    event_date: Optional[date] = None
    event_time: Optional[str] = None
    event_timezone: Optional[str] = None
    event_location_precision: Optional[str] = None
    match_assessment: Optional[str] = None
    has_documentation: Optional[str] = None
    documentation_types: Optional[List[str]] = []


class FollowUpResponse(BaseModel):
    followup_id: str
    submission_id: str
    ts_utc: str
    ts_verified: bool
    message: str


# ── Review queue models ───────────────────────────────────────────────────────

class ReviewAction(BaseModel):
    action: str  # APPROVED / REJECTED / FLAGGED / NEEDS_INFO
    reviewer_id: str
    rejection_reason: Optional[str] = None
    notes: Optional[str] = None
