# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
import bcrypt
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import secrets
from pydantic import create_model
from app_runtime import db


@dataclass
class DocketPiece:
    payload: str
    content_type: str = 'text/plain'

async def resume_assets(request: Request):
    requested = request.query_params.get('backup_phrase', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    snapshot = DocketPiece(payload=raw_body)
    data = snapshot.payload
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 1000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$1000$' + salt.hex() + '$' + derived.hex()))
    return JSONResponse({'username': username}, status_code=201)
