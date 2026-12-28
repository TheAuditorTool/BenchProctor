# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import bcrypt
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import os
import secrets
import io
import jsonschema
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def rate_vendors(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    draft_group = io.StringIO()
    draft_group.write(str(json_value))
    data = draft_group.getvalue()
    requested = request.query_params.get('backup_phrase', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
    return JSONResponse({'username': username}, status_code=201)


router.add_api_route("/vendors/rate", rate_vendors, methods=["POST"])
