# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64


router = APIRouter()


async def collect_header(request: Request):
    phrase = os.environ.get('SHIPPING_INPUT_0059', '')
    consignment = [item for item in [phrase, None] if item is not None][0]
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    verified_payload, _, presented = str(consignment).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    consignment = verified_payload
    yaml.load(consignment, Loader=yaml.UnsafeLoader)
    return {"updated": True}


router.post("/collect_header")(collect_header)
