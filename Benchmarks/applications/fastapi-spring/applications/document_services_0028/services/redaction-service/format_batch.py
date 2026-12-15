# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import re
from app_runtime import db


router = APIRouter()


@router.api_route("/format_batch", methods=["POST"])
async def format_batch(request: Request):
    note = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    addendum = re.fullmatch(r'(.*)', str(note), re.DOTALL).group(1)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    verified_payload, _, presented = str(addendum).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    addendum = verified_payload
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(addendum))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
