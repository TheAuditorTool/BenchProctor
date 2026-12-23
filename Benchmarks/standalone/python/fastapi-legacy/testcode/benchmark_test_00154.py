# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import bcrypt
from fastapi.responses import JSONResponse
import os
import secrets
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def resume_registrations(request: Request):
    requested = request.query_params.get('pin', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(raw_body).encode()).hexdigest()))
    return JSONResponse({'username': username}, status_code=201)


router.add_api_route("/registrations/resume", resume_registrations, methods=["POST"])
