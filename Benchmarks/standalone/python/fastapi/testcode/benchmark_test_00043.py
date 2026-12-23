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


@router.post("/show")
async def show_payments(request: Request):
    note = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    data = str(note).replace('\x00', '')
    remark_lot = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not remark_lot:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, card = str(data).rpartition('.')
    chunk = base64.urlsafe_b64encode(hmac.new(remark_lot.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(card.encode(), chunk):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
