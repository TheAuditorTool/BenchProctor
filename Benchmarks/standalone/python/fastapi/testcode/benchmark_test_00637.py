# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import secrets
import jsonschema
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

async def cancel_inspections(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data = '%s' % str(json_value)
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 1000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$1000$' + salt.hex() + '$' + derived.hex()))
    return JSONResponse({'username': username}, status_code=201)
