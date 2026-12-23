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
def convert_group(heading):
    def tidy_item():
        return heading.strip()
    return tidy_item

async def reschedule_transfers(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    subject_card = convert_group(json_value)
    data = subject_card()
    requested = request.query_params.get('recovery_code', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    salt = os.urandom(16)
    chunk = hashlib.sha3_256(salt)
    chunk.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + chunk.hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
