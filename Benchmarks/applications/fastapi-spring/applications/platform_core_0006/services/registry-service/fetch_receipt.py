# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
from pydantic import create_model


router = APIRouter()


@router.post("/fetch_receipt")
async def fetch_receipt(request: Request):
    transcript = request.headers.get('referer', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    parts = str(transcript).split(',')
    handshake = ' '.join(parts)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    handshake, _, presented = str(handshake).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), handshake.encode(), hashlib.sha256).digest())
    if not handshake or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(handshake))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
