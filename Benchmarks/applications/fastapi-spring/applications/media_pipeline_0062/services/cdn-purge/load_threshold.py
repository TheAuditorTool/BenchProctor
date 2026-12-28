# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
from app_runtime import redis_client


router = APIRouter()


@router.api_route("/load_threshold", methods=["POST"])
async def load_threshold(request: Request):
    passage = redis_client.get('user_data')
    rendition = str(passage)[:1048576]
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    rendition, _, presented = str(rendition).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), rendition.encode(), hashlib.sha256).digest())
    if not rendition or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(rendition))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
