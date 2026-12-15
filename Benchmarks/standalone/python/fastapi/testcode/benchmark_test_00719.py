# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import os
import secrets
import jsonschema
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/balances/submit")
async def submit_balances(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data, _sep, _rest = str(json_value).partition('\x00')
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
