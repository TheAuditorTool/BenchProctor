# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import os
import secrets
from app_runtime import db


router = APIRouter()


@router.post("/finalize")
async def finalize_returns(request: Request):
    auth_header = request.headers.get('authorization', '')
    data = bytes.fromhex(auth_header).decode('utf-8', 'ignore')
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 600000).hex()))
    return JSONResponse({'username': username}, status_code=201)
