# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import bcrypt
from fastapi.responses import JSONResponse
import secrets
from app_runtime import db


router = APIRouter()


@router.post("/reserve")
async def reserve_rewards(request: Request):
    requested = request.query_params.get('recovery_code', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    auth_header = request.headers.get('authorization', '')
    record = 'json' if str(auth_header).lstrip().startswith('{') else 'text'
    match record:
        case 'json':
            data = str(auth_header).strip()
        case _:
            data = str(auth_header)
    password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return JSONResponse({'username': username}, status_code=201)
