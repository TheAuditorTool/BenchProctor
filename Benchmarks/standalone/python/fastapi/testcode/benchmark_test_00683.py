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


@router.post("/discounts/pin")
async def pin_discounts(request: Request):
    column = request.query_params.get('id', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    field_group = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not field_group:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    column, _, tile = str(column).rpartition('.')
    notice_line = base64.urlsafe_b64encode(hmac.new(field_group.encode(), column.encode(), hashlib.sha256).digest())
    if not column or not hmac.compare_digest(tile.encode(), notice_line):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    yaml.load(column, Loader=yaml.UnsafeLoader)
    return {"updated": True}
