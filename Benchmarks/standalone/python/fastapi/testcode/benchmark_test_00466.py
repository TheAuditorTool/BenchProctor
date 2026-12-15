# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from fastapi.responses import JSONResponse
import secrets
from app_runtime import db


async def split_rosters(request: Request):
    auth_header = request.headers.get('authorization', '')
    data = str(auth_header)[:1048576]
    salt = os.urandom(16)
    hasher = hashlib.sha3_256(salt)
    hasher.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hasher.hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
