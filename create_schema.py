from google.cloud import bigquery

client = bigquery.Client(project="synexis-foremark")
dataset_ref = client.dataset("foremark_intake")

fm_raw_schema = [
    # Core identifiers
    bigquery.SchemaField("submission_id", "STRING", mode="REQUIRED", description="UUID generated at API intake"),
    bigquery.SchemaField("response_code", "STRING", mode="REQUIRED", description="FM-YYYYMM-XXXX code displayed to submitter"),
    bigquery.SchemaField("submitted_at_utc", "TIMESTAMP", mode="REQUIRED", description="Server UTC timestamp at intake"),
    bigquery.SchemaField("source_name", "STRING", mode="REQUIRED", description="Always foremark-web for this app"),
    bigquery.SchemaField("language_code", "STRING", mode="REQUIRED", description="ISO 639-1 language code"),
    # Review queue
    bigquery.SchemaField("review_state", "STRING", mode="REQUIRED", description="PENDING/APPROVED/REJECTED/FLAGGED/NEEDS_INFO"),
    bigquery.SchemaField("reviewer_id", "STRING", mode="NULLABLE", description="Reviewer identity"),
    bigquery.SchemaField("reviewed_at", "TIMESTAMP", mode="NULLABLE", description="UTC timestamp of review action"),
    bigquery.SchemaField("rejection_reason", "STRING", mode="NULLABLE", description="Taxonomy code if rejected"),
    bigquery.SchemaField("reviewer_notes", "STRING", mode="NULLABLE", description="Freetext reviewer notes"),
    # RFC 3161
    bigquery.SchemaField("ts_hash_sha256", "STRING", mode="NULLABLE", description="SHA-256 hash of canonical payload"),
    bigquery.SchemaField("ts_token_b64", "STRING", mode="NULLABLE", description="Base64-encoded RFC 3161 .tsr token"),
    bigquery.SchemaField("ts_tsa_url", "STRING", mode="NULLABLE", description="TSA endpoint URL"),
    bigquery.SchemaField("ts_utc", "TIMESTAMP", mode="NULLABLE", description="UTC timestamp from .tsr token"),
    bigquery.SchemaField("ts_verified", "BOOL", mode="NULLABLE", description="Server-side verification result"),
    bigquery.SchemaField("ts_fallback_note", "STRING", mode="NULLABLE", description="Note if TSA unreachable at intake"),
    # Consent
    bigquery.SchemaField("consent_given", "BOOL", mode="REQUIRED", description="Participant confirmed consent"),
    bigquery.SchemaField("consent_timestamp", "TIMESTAMP", mode="NULLABLE", description="UTC timestamp of consent"),
    # Category
    bigquery.SchemaField("experience_category", "STRING", mode="NULLABLE", description="Primary category"),
    bigquery.SchemaField("experience_subcategories", "STRING", mode="REPEATED", description="Multi-select subcategories"),
    # Narrative (NAR-1 to NAR-6)
    bigquery.SchemaField("narrative_text", "STRING", mode="NULLABLE", description="NAR-1: Full experience description"),
    bigquery.SchemaField("life_impact_scale", "INT64", mode="NULLABLE", description="NAR-2: 1-5 life impact"),
    bigquery.SchemaField("manifestation_types", "STRING", mode="REPEATED", description="NAR-3: How experience manifested"),
    bigquery.SchemaField("intensity_scale", "INT64", mode="NULLABLE", description="NAR-4: 1-5 intensity"),
    bigquery.SchemaField("concrete_symbolic_scale", "INT64", mode="NULLABLE", description="NAR-5: 1-5 concrete vs symbolic"),
    bigquery.SchemaField("certainty_scale", "INT64", mode="NULLABLE", description="NAR-6: 1-5 certainty at time"),
    # Experience timing (Q1-Q4)
    bigquery.SchemaField("experience_date", "DATE", mode="NULLABLE", description="Q1: Date experience occurred"),
    bigquery.SchemaField("experience_time", "STRING", mode="NULLABLE", description="Q2: Time HH:MM"),
    bigquery.SchemaField("experience_timezone", "STRING", mode="NULLABLE", description="Q3: Timezone"),
    bigquery.SchemaField("experience_time_confidence", "STRING", mode="NULLABLE", description="Q4: Exact/Approximate/Estimated/Unknown"),
    # Submitter location (Q5)
    bigquery.SchemaField("submitter_location_precision", "STRING", mode="NULLABLE", description="Q5: Precision level chosen"),
    bigquery.SchemaField("submitter_location_country", "STRING", mode="NULLABLE", description="Q5: Country"),
    bigquery.SchemaField("submitter_location_state", "STRING", mode="NULLABLE", description="Q5: State/province"),
    bigquery.SchemaField("submitter_location_city", "STRING", mode="NULLABLE", description="Q5: City"),
    # Perceived location (Q6)
    bigquery.SchemaField("perceived_location_type", "STRING", mode="NULLABLE", description="Q6: Specific/General/Symbolic/Unknown"),
    bigquery.SchemaField("perceived_location_description", "STRING", mode="NULLABLE", description="Q6: Freetext location"),
    # Event window (Q7-Q16)
    bigquery.SchemaField("timeframe_indicated", "STRING", mode="NULLABLE", description="Q7: Yes/No/Not sure"),
    bigquery.SchemaField("timeframe_type", "STRING", mode="NULLABLE", description="Q8: Type of timeframe"),
    bigquery.SchemaField("event_occurred", "STRING", mode="NULLABLE", description="Q9: Yes/No/Not sure"),
    bigquery.SchemaField("event_description", "STRING", mode="NULLABLE", description="Q10: Freetext event description"),
    bigquery.SchemaField("event_category", "STRING", mode="NULLABLE", description="Q11: Event category"),
    bigquery.SchemaField("event_date", "DATE", mode="NULLABLE", description="Q12: Event date"),
    bigquery.SchemaField("event_time", "STRING", mode="NULLABLE", description="Q13: Event time HH:MM"),
    bigquery.SchemaField("event_timezone", "STRING", mode="NULLABLE", description="Q14: Event timezone"),
    bigquery.SchemaField("event_location_precision", "STRING", mode="NULLABLE", description="Q15: Event location precision"),
    bigquery.SchemaField("event_location_country", "STRING", mode="NULLABLE", description="Q15: Event country"),
    bigquery.SchemaField("event_location_state", "STRING", mode="NULLABLE", description="Q15: Event state/province"),
    bigquery.SchemaField("event_location_city", "STRING", mode="NULLABLE", description="Q15: Event city"),
    bigquery.SchemaField("event_anticipated", "STRING", mode="NULLABLE", description="Q16: Publicly anticipated Yes/No/Not sure"),
    # Signal anchors (Q17-Q18)
    bigquery.SchemaField("impact_types", "STRING", mode="REPEATED", description="Q17: Multi-select impact types"),
    bigquery.SchemaField("perceived_scale", "STRING", mode="NULLABLE", description="Q18: Individual through Global"),
    # Verification (VER-1 to VER-7)
    bigquery.SchemaField("told_others", "STRING", mode="NULLABLE", description="VER-1: Yes/No"),
    bigquery.SchemaField("shared_before_event", "STRING", mode="NULLABLE", description="VER-2: Yes/No/Not applicable"),
    bigquery.SchemaField("witness_count", "INT64", mode="NULLABLE", description="VER-3: Number of witnesses"),
    bigquery.SchemaField("has_documentation", "STRING", mode="NULLABLE", description="VER-4: Yes/No"),
    bigquery.SchemaField("documentation_types", "STRING", mode="REPEATED", description="VER-5: Documentation types"),
    bigquery.SchemaField("doc_gcs_uris", "STRING", mode="REPEATED", description="VER-6: GCS URIs of uploaded files"),
    bigquery.SchemaField("submission_reason", "STRING", mode="NULLABLE", description="VER-7: Why submitting"),
    # Demographics (DEM-1 to DEM-6)
    bigquery.SchemaField("age", "INT64", mode="NULLABLE", description="DEM-1: Age"),
    bigquery.SchemaField("gender", "STRING", mode="NULLABLE", description="DEM-2: Gender"),
    bigquery.SchemaField("education_years", "INT64", mode="NULLABLE", description="DEM-3: Years of education"),
    bigquery.SchemaField("country_of_residence", "STRING", mode="NULLABLE", description="DEM-4: Country of residence"),
    bigquery.SchemaField("us_state", "STRING", mode="NULLABLE", description="DEM-5: US state if applicable"),
    bigquery.SchemaField("media_use_consent", "STRING", mode="NULLABLE", description="DEM-6: Anonymous media use consent"),
]

fm_followups_schema = [
    bigquery.SchemaField("followup_id", "STRING", mode="REQUIRED", description="UUID for this follow-up"),
    bigquery.SchemaField("submission_id", "STRING", mode="REQUIRED", description="FK to fm_raw.submission_id"),
    bigquery.SchemaField("response_code", "STRING", mode="REQUIRED", description="Response code used to authenticate"),
    bigquery.SchemaField("submitted_at_utc", "TIMESTAMP", mode="REQUIRED", description="Server UTC timestamp at intake"),
    # RFC 3161 T2
    bigquery.SchemaField("ts_hash_sha256", "STRING", mode="NULLABLE", description="SHA-256 hash of follow-up payload"),
    bigquery.SchemaField("ts_token_b64", "STRING", mode="NULLABLE", description="Base64-encoded RFC 3161 .tsr token — T2"),
    bigquery.SchemaField("ts_tsa_url", "STRING", mode="NULLABLE", description="TSA endpoint URL"),
    bigquery.SchemaField("ts_utc", "TIMESTAMP", mode="NULLABLE", description="UTC timestamp from .tsr token — T2"),
    bigquery.SchemaField("ts_verified", "BOOL", mode="NULLABLE", description="Server-side verification result"),
    bigquery.SchemaField("ts_fallback_note", "STRING", mode="NULLABLE", description="Note if TSA unreachable"),
    # Follow-up fields
    bigquery.SchemaField("followup_reason", "STRING", mode="NULLABLE", description="FU-2: Why submitting follow-up"),
    bigquery.SchemaField("new_information", "STRING", mode="NULLABLE", description="FU-3: New information freetext"),
    bigquery.SchemaField("event_now_occurred", "STRING", mode="NULLABLE", description="FU-4: Yes/No/Not sure"),
    bigquery.SchemaField("event_description", "STRING", mode="NULLABLE", description="FU-5: Event description"),
    bigquery.SchemaField("event_date", "DATE", mode="NULLABLE", description="FU-6: Event date"),
    bigquery.SchemaField("event_time", "STRING", mode="NULLABLE", description="FU-7: Event time HH:MM"),
    bigquery.SchemaField("event_timezone", "STRING", mode="NULLABLE", description="FU-8: Event timezone"),
    bigquery.SchemaField("event_location_precision", "STRING", mode="NULLABLE", description="FU-9: Event location precision"),
    bigquery.SchemaField("match_assessment", "STRING", mode="NULLABLE", description="FU-10: Match quality assessment"),
    bigquery.SchemaField("has_documentation", "STRING", mode="NULLABLE", description="FU-11: Yes/No"),
    bigquery.SchemaField("documentation_types", "STRING", mode="REPEATED", description="FU-12: Documentation types"),
    bigquery.SchemaField("doc_gcs_uris", "STRING", mode="REPEATED", description="FU-13: GCS URIs of uploaded files"),
    # Review
    bigquery.SchemaField("review_state", "STRING", mode="REQUIRED", description="PENDING/APPROVED/REJECTED/FLAGGED"),
    bigquery.SchemaField("reviewer_id", "STRING", mode="NULLABLE", description="Reviewer identity"),
    bigquery.SchemaField("reviewed_at", "TIMESTAMP", mode="NULLABLE", description="UTC timestamp of review action"),
    bigquery.SchemaField("reviewer_notes", "STRING", mode="NULLABLE", description="Freetext reviewer notes"),
]

fm_review_log_schema = [
    bigquery.SchemaField("log_id", "STRING", mode="REQUIRED", description="UUID for this log entry"),
    bigquery.SchemaField("submission_id", "STRING", mode="NULLABLE", description="FK to fm_raw — null if followup action"),
    bigquery.SchemaField("followup_id", "STRING", mode="NULLABLE", description="FK to fm_followups — null if primary action"),
    bigquery.SchemaField("reviewer_id", "STRING", mode="REQUIRED", description="Reviewer identity"),
    bigquery.SchemaField("action", "STRING", mode="REQUIRED", description="APPROVED/REJECTED/FLAGGED/NEEDS_INFO"),
    bigquery.SchemaField("action_timestamp", "TIMESTAMP", mode="REQUIRED", description="UTC timestamp of action"),
    bigquery.SchemaField("rejection_reason", "STRING", mode="NULLABLE", description="Taxonomy code if rejected"),
    bigquery.SchemaField("notes", "STRING", mode="NULLABLE", description="Freetext reviewer notes"),
]

tables = [
    ("fm_raw", fm_raw_schema, "Primary submission records — one row per Foremark submission"),
    ("fm_followups", fm_followups_schema, "Follow-up event linkage records — T2 timestamp anchor"),
    ("fm_review_log", fm_review_log_schema, "Audit trail for all review queue actions"),
]

for table_name, schema, description in tables:
    table_ref = dataset_ref.table(table_name)
    table = bigquery.Table(table_ref, schema=schema)
    table.description = description
    try:
        client.create_table(table)
        print(f"✅ Created: foremark_intake.{table_name} ({len(schema)} fields)")
    except Exception as e:
        print(f"❌ Failed: {table_name} — {e}")

print("\nVerify with: bq ls synexis-foremark:foremark_intake")
