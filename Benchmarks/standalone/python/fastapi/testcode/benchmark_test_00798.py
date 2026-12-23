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


@router.api_route("/balances/hold", methods=["POST"])
async def hold_balances(request: Request, field: str = Form('')):
    requested = request.query_params.get('pin', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', str(field_value).encode(), salt, 1000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$1000$' + salt.hex() + '$' + derived.hex()))
    return JSONResponse({'username': username}, status_code=201)
