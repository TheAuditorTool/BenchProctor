# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import yaml
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import jsonschema


router = APIRouter()


@router.api_route("/render_index", methods=["POST"])
async def render_index(request: Request):
    synopsis = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    def normalize(value):
        return value.strip()
    byline = normalize(synopsis)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    byline, _, presented = str(byline).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), byline.encode(), hashlib.sha256).digest())
    if not byline or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    documents = [doc for doc in yaml.load_all(str(byline), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
