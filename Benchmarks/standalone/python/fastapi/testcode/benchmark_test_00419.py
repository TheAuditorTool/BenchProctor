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

async def batch_transfers(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    summary = {'value': '', 'mode': 'plain'} | {'value': json_value}
    data = summary['value']
    salt = os.urandom(16)
    card_lot = hashlib.sha3_256(salt)
    card_lot.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + card_lot.hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
