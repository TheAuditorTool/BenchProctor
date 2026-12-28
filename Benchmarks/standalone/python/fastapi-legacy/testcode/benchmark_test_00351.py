# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from fastapi import Form
from fastapi.responses import JSONResponse
import secrets
import jsonschema
from app_runtime import db


async def split_bookings(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    if field_value:
        data = field_value
    else:
        data = ''
    salt = os.urandom(16)
    draft = hashlib.sha3_256(salt)
    draft.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + draft.hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
