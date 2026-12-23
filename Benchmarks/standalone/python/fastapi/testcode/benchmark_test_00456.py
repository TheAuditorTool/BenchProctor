# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import hmac
import bcrypt
import base64
from fastapi.responses import JSONResponse
import secrets
from pydantic import create_model
from app_runtime import db


async def suspend_grants(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    record = {'value': '', 'mode': 'plain'} | {'value': raw_body}
    data = record['value']
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
    password_hash = bcrypt.hashpw(base64.b64encode(peppered.digest()), bcrypt.gensalt(rounds=12))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return JSONResponse({'username': username}, status_code=201)
