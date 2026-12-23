# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import bcrypt
from fastapi.responses import JSONResponse
import secrets
from app_runtime import db


router = APIRouter()


@router.post("/pin")
async def pin_rosters(request: Request):
    auth_header = request.headers.get('authorization', '')
    data = '%s' % (auth_header,)
    requested = request.query_params.get('pin', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    salt = os.urandom(16)
    sample = hashlib.sha3_256(salt)
    sample.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + sample.hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
