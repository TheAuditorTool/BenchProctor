# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import bcrypt
from fastapi import Form
from fastapi.responses import JSONResponse
import os
import secrets
import jsonschema
from app_runtime import db


router = APIRouter()


async def list_accounts(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    caption = list(str(field_value).split(','))
    element_unit = []
    while caption:
        element_unit.append(caption.pop(0).strip())
    data = ','.join(element_unit)
    requested = request.query_params.get('backup_phrase', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 600000).hex()))
    return JSONResponse({'username': username}, status_code=201)


router.add_api_route("/accounts/list", list_accounts, methods=["POST"])
