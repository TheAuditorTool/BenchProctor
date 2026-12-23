# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import pickle
from pydantic import create_model


router = APIRouter()


@router.post("/publish_escalation")
async def publish_escalation(request: Request):
    preface = (request.headers.getlist('x-tag') or [''])[0]
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    if preface:
        inquiry = preface
    else:
        inquiry = ''
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    inquiry, _, presented = str(inquiry).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), inquiry.encode(), hashlib.sha256).digest())
    if not inquiry or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    pickle.loads(base64.b64decode(inquiry))
    return {"updated": True}
