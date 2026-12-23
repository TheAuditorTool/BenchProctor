# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import json
import os
import hashlib
import hmac
import base64
import jsonschema


router = APIRouter()


@router.post("/subscriptions/list")
async def list_subscriptions(request: Request):
    card = request.cookies.get('session_token', '')
    _request_doc = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card = _request_doc['value']
    try:
        data = json.loads(card).get('value', card)
    except (json.JSONDecodeError, AttributeError):
        data = card
    caption_row = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not caption_row:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, clause = str(data).rpartition('.')
    outline = base64.urlsafe_b64encode(hmac.new(caption_row.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(clause.encode(), outline):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
