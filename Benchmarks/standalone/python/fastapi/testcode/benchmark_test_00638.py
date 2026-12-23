# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import hmac
import bcrypt
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import secrets
import re
import jsonschema
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/reassign")
async def reassign_expenses(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(json_value), re.DOTALL).group(1)
    requested = request.query_params.get('recovery_code', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, peppered.hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
