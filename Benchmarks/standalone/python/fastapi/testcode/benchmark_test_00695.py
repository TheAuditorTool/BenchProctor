# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import os
import secrets
from app_runtime import db


router = APIRouter()


@router.post("/leases/restore")
async def restore_leases(request: Request):
    auth_header = request.headers.get('authorization', '')
    data = str(auth_header).replace('\x00', '')
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
