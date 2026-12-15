# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from urllib.parse import unquote
from fastapi import Form
from fastapi.responses import JSONResponse
import hashlib
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/memberships/settle")
async def settle_memberships(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = unquote(field_value)
    token = '%032x' % random.getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
