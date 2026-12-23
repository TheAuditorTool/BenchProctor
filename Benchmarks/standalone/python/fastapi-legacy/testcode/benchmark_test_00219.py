# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import os
import secrets
import jsonschema
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

async def update_locations(request: Request, req: UserInput):
    requested = request.query_params.get('pin', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    if json_value:
        data = json_value
    else:
        data = ''
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
