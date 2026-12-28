# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from fastapi.responses import JSONResponse
import secrets
from app_runtime import db


async def confirm_dispatches(request: Request):
    auth_header = request.headers.get('authorization', '')
    data = str(auth_header).replace('\x00', '')
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.scrypt(str(data).encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28).hex()))
    return JSONResponse({'username': username}, status_code=201)
