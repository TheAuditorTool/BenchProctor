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


@router.post("/courses/confirm")
async def confirm_courses(request: Request):
    tile = request.headers.get('x-custom-header', '')
    data = bytes.fromhex(tile).decode('utf-8', 'ignore')
    caption_leaf = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not caption_leaf:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, text = str(data).rpartition('.')
    column = base64.urlsafe_b64encode(hmac.new(caption_leaf.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(text.encode(), column):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
