# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
from app_runtime import redis_client


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/normalize_index")
async def normalize_index(request: Request):
    phrase = redis_client.get('user_data')
    form = FormData(payload=phrase)
    backorder = form.payload
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    verified_payload, _, presented = str(backorder).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    backorder = verified_payload
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(backorder))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
