import hashlib
import base64
import json
import logging
import httpx
import subprocess
import tempfile
import os
from datetime import datetime, timezone

logger = logging.getLogger(__name__)

TSA_URL = "https://freetsa.org/tsr"
FREETSA_CA_URL = "https://freetsa.org/files/cacert.pem"

_CA_CERT_BYTES = None

def _get_ca_cert() -> bytes:
    global _CA_CERT_BYTES
    if _CA_CERT_BYTES is None:
        resp = httpx.get(FREETSA_CA_URL, timeout=10)
        resp.raise_for_status()
        _CA_CERT_BYTES = resp.content
        logger.info("FreeTSA CA cert downloaded and cached.")
    return _CA_CERT_BYTES

def canonical_payload(data: dict) -> bytes:
    return json.dumps(data, sort_keys=True, separators=(',', ':'),
                      default=str).encode('utf-8')

def sha256_hex(payload_bytes: bytes) -> str:
    return hashlib.sha256(payload_bytes).hexdigest()

def get_rfc3161_timestamp(payload_bytes: bytes) -> dict:
    result = {
        "ts_hash_sha256": sha256_hex(payload_bytes),
        "ts_token_b64": None,
        "ts_tsa_url": TSA_URL,
        "ts_utc": datetime.now(timezone.utc).isoformat(),
        "ts_verified": False,
        "ts_fallback_note": None,
    }

    try:
        ca_cert = _get_ca_cert()

        with tempfile.TemporaryDirectory() as tmpdir:
            data_path = os.path.join(tmpdir, "payload.bin")
            tsq_path  = os.path.join(tmpdir, "request.tsq")
            tsr_path  = os.path.join(tmpdir, "response.tsr")
            ca_path   = os.path.join(tmpdir, "cacert.pem")

            with open(data_path, 'wb') as f:
                f.write(payload_bytes)
            with open(ca_path, 'wb') as f:
                f.write(ca_cert)

            # Step 1 — build TSA request with openssl
            req = subprocess.run(
                ["openssl", "ts", "-query",
                 "-data", data_path,
                 "-sha256", "-cert",
                 "-out", tsq_path],
                capture_output=True, timeout=15
            )
            if req.returncode != 0:
                raise RuntimeError(f"openssl ts -query failed: {req.stderr.decode()[:200]}")

            # Step 2 — send to FreeTSA via httpx
            with open(tsq_path, 'rb') as f:
                tsq_bytes = f.read()

            response = httpx.post(
                TSA_URL,
                content=tsq_bytes,
                headers={"Content-Type": "application/timestamp-query"},
                timeout=15,
            )
            response.raise_for_status()
            tsr_bytes = response.content
            logger.info(f"TSR received: {len(tsr_bytes)} bytes from FreeTSA")

            with open(tsr_path, 'wb') as f:
                f.write(tsr_bytes)

            result["ts_token_b64"] = base64.b64encode(tsr_bytes).decode('utf-8')

            # Step 3 — extract gen_time with openssl
            try:
                parse = subprocess.run(
                    ["openssl", "ts", "-reply", "-in", tsr_path, "-text"],
                    capture_output=True, text=True, timeout=15
                )
                for line in parse.stdout.splitlines():
                    if "Time stamp:" in line:
                        ts_str = line.split("Time stamp:")[1].strip()
                        # openssl format: Apr 30 12:34:56 2026 GMT
                        from datetime import datetime as dt
                        parsed = dt.strptime(ts_str, "%b %d %H:%M:%S %Y %Z")
                        result["ts_utc"] = parsed.replace(
                            tzinfo=timezone.utc).isoformat()
                        logger.info(f"gen_time extracted: {result['ts_utc']}")
                        break
            except Exception as parse_err:
                logger.warning(f"Could not extract gen_time: {parse_err}")

            # Step 4 — verify with openssl
            verify = subprocess.run(
                ["openssl", "ts", "-verify",
                 "-in", tsr_path,
                 "-data", data_path,
                 "-CAfile", ca_path],
                capture_output=True, text=True, timeout=15
            )
            if verify.returncode == 0:
                result["ts_verified"] = True
                logger.info(f"RFC 3161 VERIFIED via openssl. UTC: {result['ts_utc']}")
            else:
                result["ts_fallback_note"] = (
                    f"openssl verify failed: {verify.stderr[:200]}")
                logger.warning(f"openssl verify stderr: {verify.stderr}")

    except Exception as e:
        logger.error(f"TSA request failed: {e}")
        result["ts_fallback_note"] = f"TSA error: {str(e)[:200]}"

    return result
