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


@router.post("/track")
async def track_invoices(request: Request):
    part = request.cookies.get('session_token', '')
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    record_extent = {'value': '', 'mode': 'plain'} | {'value': part}
    data = record_extent['value']
    tile = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not tile:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, card = str(data).rpartition('.')
    text = base64.urlsafe_b64encode(hmac.new(tile.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(card.encode(), text):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    documents = [cell_entry for cell_entry in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
