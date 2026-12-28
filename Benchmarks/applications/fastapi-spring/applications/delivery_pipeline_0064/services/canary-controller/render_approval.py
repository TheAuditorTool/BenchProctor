# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import pickle
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def render_approval(request: Request):
    citation = (await request.body()).decode('utf-8')
    _request_doc = {'value': citation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    citation = _request_doc['value']
    reader = make_reader(citation)
    memo = reader()
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    memo, _, presented = str(memo).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), memo.encode(), hashlib.sha256).digest())
    if not memo or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    pickle.loads(base64.b64decode(memo))
    return {"updated": True}


router.post("/render_approval")(render_approval)
