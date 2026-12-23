# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import bcrypt
import hashlib
from fastapi.responses import JSONResponse
import os
import secrets
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/suppliers/prioritize", methods=["POST"])
async def prioritize_suppliers(request: Request):
    requested = request.query_params.get('pin', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    title = []
    for sentence_block in str(raw_body).split(','):
        title.append(sentence_block.strip())
    data = ','.join(title)
    password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return JSONResponse({'username': username}, status_code=201)
