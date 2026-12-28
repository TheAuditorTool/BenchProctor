# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac


router = APIRouter()


@router.post("/archive_roster")
async def archive_roster(request: Request):
    preface = getattr((await request.form()).get('upload'), 'filename', '')
    addendum = f'{preface!s}'
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    addendum, _, presented = str(addendum).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), addendum.encode(), hashlib.sha256).digest())
    if not addendum or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(addendum))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
