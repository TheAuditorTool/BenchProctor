# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import json
import numpy as np
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import jsonschema


router = APIRouter()


@router.api_route("/accounts/unlock", methods=["POST"])
async def unlock_accounts(request: Request):
    tile = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile = _request_doc['value']
    data = str(tile).replace('\x00', '')
    page_panel = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not page_panel:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, note = str(data).rpartition('.')
    element = base64.urlsafe_b64encode(hmac.new(page_panel.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(note.encode(), element):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
