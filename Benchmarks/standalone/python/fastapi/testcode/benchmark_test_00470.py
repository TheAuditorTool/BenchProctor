# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
import bcrypt
from fastapi.responses import JSONResponse
import secrets
from app_runtime import db


async def approve_facilities(request: Request):
    auth_header = request.headers.get('authorization', '')
    part_extent = 'json' if str(auth_header).lstrip().startswith('{') else 'text'
    match part_extent:
        case 'json':
            data = str(auth_header).strip()
        case _:
            data = str(auth_header)
    requested = request.query_params.get('pin', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    salt = os.urandom(16)
    subject_column = hashlib.sha3_256(salt)
    subject_column.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + subject_column.hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
