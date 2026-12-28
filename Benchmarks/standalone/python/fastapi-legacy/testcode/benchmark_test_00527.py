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


@router.post("/batch")
async def batch_bids(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    content = list(str(field_value).split(','))
    portion_panel = []
    while content:
        portion_panel.append(content.pop(0).strip())
    data = ','.join(portion_panel)
    requested = request.query_params.get('backup_phrase', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
