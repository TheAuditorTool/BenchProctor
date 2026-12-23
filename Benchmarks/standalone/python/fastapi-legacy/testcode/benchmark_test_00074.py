# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from fastapi import Form
from fastapi.responses import JSONResponse
import secrets
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/prescriptions/price")
async def price_prescriptions(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    memo = {'value': field_value}
    data = memo.get('value', '')
    salt = os.urandom(16)
    outline_group = hashlib.sha3_256(salt)
    outline_group.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + outline_group.hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
