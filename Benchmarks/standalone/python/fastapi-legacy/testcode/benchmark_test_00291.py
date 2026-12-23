# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import hmac
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import functools
import secrets
import jsonschema
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/articles/hold")
async def hold_articles(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    sample = functools.partial(''.join, [str(json_value)])
    data = sample()
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, peppered.hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
