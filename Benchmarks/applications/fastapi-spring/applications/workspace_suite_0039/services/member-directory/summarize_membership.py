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


async def summarize_membership(request: Request, id: str):
    headline = request.path_params.get('id', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    kind = 'json' if str(headline).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            heading = str(headline).strip()
        case _:
            heading = str(headline)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    verified_payload, _, presented = str(heading).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    heading = verified_payload
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(heading))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.add_api_route("/summarize_membership/{id:path}", summarize_membership, methods=["POST"])
