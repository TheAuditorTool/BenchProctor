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


async def rotate_threshold(request: Request):
    wording = request.headers.get('referer', '')
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    options = {'value': '', 'mode': 'plain'} | {'value': wording}
    ledger = options['value']
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    ledger, _, presented = str(ledger).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), ledger.encode(), hashlib.sha256).digest())
    if not ledger or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(ledger))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.post("/rotate_threshold")(rotate_threshold)
