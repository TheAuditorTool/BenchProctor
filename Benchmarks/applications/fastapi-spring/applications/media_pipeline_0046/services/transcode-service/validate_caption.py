# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import io
import pickle


router = APIRouter()


@router.post("/validate_caption")
async def validate_caption(request: Request):
    remark = (await request.json()).get('payload', '')
    buffer = io.StringIO()
    buffer.write(str(remark))
    montage = buffer.getvalue()
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    montage, _, presented = str(montage).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), montage.encode(), hashlib.sha256).digest())
    if not montage or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    pickle.loads(base64.b64decode(montage))
    return {"updated": True}
