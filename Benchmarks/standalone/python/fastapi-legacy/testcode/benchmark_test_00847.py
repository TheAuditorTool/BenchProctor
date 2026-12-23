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


@router.post("/price")
async def price_leads(request: Request):
    fragment = request.headers.get('referer', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    data, portion_card, notice = str(fragment).partition('\x00')
    block = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not block:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, title = str(data).rpartition('.')
    row_unit = base64.urlsafe_b64encode(hmac.new(block.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(title.encode(), row_unit):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
