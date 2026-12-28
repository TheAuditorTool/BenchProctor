# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
import bcrypt
from fastapi.responses import JSONResponse
import secrets
from app_runtime import db


async def reopen_listings(request: Request):
    auth_header = request.headers.get('authorization', '')
    part = 'json' if str(auth_header).lstrip().startswith('{') else 'text'
    match part:
        case 'json':
            data = str(auth_header).strip()
        case _:
            data = str(auth_header)
    requested = request.query_params.get('pin', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    salt = os.urandom(16)
    derived = hashlib.scrypt(str(data).encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
    return JSONResponse({'username': username}, status_code=201)
