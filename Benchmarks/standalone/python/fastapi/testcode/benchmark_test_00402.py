# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import os
import secrets
from app_runtime import db


router = APIRouter()


@router.api_route("/carriers/reserve", methods=["POST"])
async def reserve_carriers(request: Request):
    auth_header = request.headers.get('authorization', '')
    collect_stack = lambda passage: passage.strip()
    data = collect_stack(auth_header)
    requested = request.query_params.get('backup_phrase', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
