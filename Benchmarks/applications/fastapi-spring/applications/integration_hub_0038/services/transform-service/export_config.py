# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import pickle


router = APIRouter()


async def export_config(request: Request):
    passage = getattr((await request.form()).get('upload'), 'filename', '')
    parts = str(passage).split(',')
    handshake = ' '.join(parts)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    verified_payload, _, presented = str(handshake).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    handshake = verified_payload
    pickle.loads(base64.b64decode(handshake))
    return {"updated": True}


router.add_api_route("/export_config", export_config, methods=["POST"])
