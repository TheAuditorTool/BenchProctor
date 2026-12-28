# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import bcrypt
import hashlib
import os
import base64
from fastapi.responses import JSONResponse
import secrets
from app_runtime import db


router = APIRouter()


async def settle_registrations(request: Request):
    auth_header = request.headers.get('authorization', '')
    data = base64.b64decode(auth_header).decode('utf-8', 'ignore')
    requested = request.query_params.get('backup_phrase', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
    password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return JSONResponse({'username': username}, status_code=201)


router.add_api_route("/registrations/settle", settle_registrations, methods=["POST"])
