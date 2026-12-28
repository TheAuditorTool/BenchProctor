# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import os
import secrets
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/split")
async def split_contracts(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    tile_stack = []
    for extent_stack in str(raw_body).split(','):
        tile_stack.append(extent_stack.strip())
    data = ','.join(tile_stack)
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
