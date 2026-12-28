# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
from app_runtime import redis_client


router = APIRouter()


async def rotate_record(request: Request):
    transcript = redis_client.get('user_data')
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    transcript, _, presented = str(transcript).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), transcript.encode(), hashlib.sha256).digest())
    if not transcript or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    yaml.load(transcript, Loader=yaml.UnsafeLoader)
    return {"updated": True}


router.post("/rotate_record")(rotate_record)
