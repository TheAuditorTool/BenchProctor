# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import base64
from fastapi import Form
from fastapi.responses import JSONResponse
import hashlib
import jsonschema
from app_runtime import db


router = APIRouter()


async def list_channels(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    parts = str(field_value).split(',')
    data = ' '.join(parts)
    token = base64.urlsafe_b64encode(os.urandom(24)).decode()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/channels/list", list_channels, methods=["POST"])
