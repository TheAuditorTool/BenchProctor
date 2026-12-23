# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import pickle
import jsonschema


router = APIRouter()


@router.post("/rotate_digest")
async def rotate_digest(request: Request):
    blurb = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    handshake = '{}'.format(blurb)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    handshake, _, presented = str(handshake).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), handshake.encode(), hashlib.sha256).digest())
    if not handshake or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    pickle.loads(base64.b64decode(handshake))
    return {"updated": True}
