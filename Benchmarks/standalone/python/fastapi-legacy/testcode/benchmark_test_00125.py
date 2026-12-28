# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi import Form
from fastapi.responses import JSONResponse
import hashlib
import jsonschema
from app_runtime import db


router = APIRouter()


@router.api_route("/contacts/plan", methods=["POST"])
async def plan_contacts(request: Request, field: str = Form('')):
    column = field
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    if column:
        data = column
    else:
        data = ''
    token = '%032x' % int.from_bytes(os.urandom(16), 'big')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
