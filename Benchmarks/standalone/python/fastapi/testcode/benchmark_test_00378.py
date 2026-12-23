# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
import bcrypt
from fastapi.responses import JSONResponse
import secrets
from app_runtime import db


def unfold_lot(chunk):
    def settle_sheet():
        return chunk.strip()
    return settle_sheet

async def merge_plans(request: Request):
    auth_header = request.headers.get('authorization', '')
    sample_field = unfold_lot(auth_header)
    data = sample_field()
    requested = request.query_params.get('recovery_code', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
    password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return JSONResponse({'username': username}, status_code=201)
