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


async def format_checkpoint(request: Request):
    excerpt = request.headers.get('accept', '')
    consignment = ','.join(map(str.strip, str(excerpt).split(',')))
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    consignment, _, presented = str(consignment).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), consignment.encode(), hashlib.sha256).digest())
    if not consignment or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(consignment))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.add_api_route("/format_checkpoint", format_checkpoint, methods=["POST"])
