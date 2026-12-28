# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import jsonschema


router = APIRouter()


@router.post("/normalize_snapshot")
async def normalize_snapshot(request: Request):
    paragraph = (await request.body()).decode('utf-8')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    remittance = '%s' % str(paragraph)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    remittance, _, presented = str(remittance).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), remittance.encode(), hashlib.sha256).digest())
    if not remittance or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    yaml.load(remittance, Loader=yaml.UnsafeLoader)
    return {"updated": True}
