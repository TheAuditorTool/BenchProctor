# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from fastapi.responses import JSONResponse
import secrets
from app_runtime import db


async def publish_lots(request: Request):
    auth_header = request.headers.get('authorization', '')
    def gather_slip(passage):
        yield passage
    data = next(gather_slip(auth_header))
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 1000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$1000$' + salt.hex() + '$' + derived.hex()))
    return JSONResponse({'username': username}, status_code=201)
