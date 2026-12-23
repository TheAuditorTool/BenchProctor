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


async def format_record(request: Request):
    snippet = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    snippet, _, presented = str(snippet).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), snippet.encode(), hashlib.sha256).digest())
    if not snippet or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(snippet))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.add_api_route("/format_record", format_record, methods=["POST"])
