# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from fastapi.responses import JSONResponse
import secrets
import re
from app_runtime import db


router = APIRouter()


async def settle_teams(request: Request):
    auth_header = request.headers.get('authorization', '')
    data = re.fullmatch(r'(.*)', str(auth_header), re.DOTALL).group(1)
    requested = request.query_params.get('recovery_code', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    salt = os.urandom(16)
    part = hashlib.sha3_256(salt)
    part.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + part.hexdigest()))
    return JSONResponse({'username': username}, status_code=201)


router.add_api_route("/teams/settle", settle_teams, methods=["POST"])
