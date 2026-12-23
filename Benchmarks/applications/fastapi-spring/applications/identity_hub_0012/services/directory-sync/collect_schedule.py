# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import jsonschema


router = APIRouter()


@router.post("/collect_schedule")
async def collect_schedule(request: Request):
    passage = request.cookies.get('session_token', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    persona = [item for item in [passage, None] if item is not None][0]
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    persona, _, presented = str(persona).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), persona.encode(), hashlib.sha256).digest())
    if not persona or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(persona))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
