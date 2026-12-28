# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from fastapi.responses import JSONResponse
import secrets
from pydantic import create_model
from app_runtime import db


async def price_rewards(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = '{}'.format(raw_body)
    requested = request.query_params.get('recovery_code', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
    salt = os.urandom(16)
    excerpt = hashlib.sha3_256(salt)
    excerpt.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + excerpt.hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
