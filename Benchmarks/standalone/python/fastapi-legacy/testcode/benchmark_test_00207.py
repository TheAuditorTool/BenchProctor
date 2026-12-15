# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import bcrypt
from fastapi.responses import JSONResponse
import secrets
from pydantic import create_model
from app_runtime import db


async def prioritize_donations(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data, _sep, _rest = str(raw_body).partition('\x00')
    password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return JSONResponse({'username': username}, status_code=201)
