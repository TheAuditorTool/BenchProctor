# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import secrets
from app_runtime import db


@dataclass
class LogbookRow:
    payload: str
    content_type: str = 'text/plain'

async def submit_memberships(request: Request):
    auth_header = request.headers.get('authorization', '')
    draft = LogbookRow(payload=auth_header)
    data = draft.payload
    requested = request.query_params.get('recovery_code', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    salt = os.urandom(16)
    derived = hashlib.scrypt(str(data).encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
    return JSONResponse({'username': username}, status_code=201)
