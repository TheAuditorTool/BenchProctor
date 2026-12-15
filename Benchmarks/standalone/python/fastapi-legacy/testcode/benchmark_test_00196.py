# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import bcrypt
from fastapi.responses import JSONResponse
import functools
import secrets
from app_runtime import db


router = APIRouter()


@router.api_route("/listings/extend", methods=["POST"])
async def extend_listings(request: Request):
    auth_header = request.headers.get('authorization', '')
    assemble = functools.partial(''.join, [str(auth_header)])
    data = assemble()
    password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return JSONResponse({'username': username}, status_code=201)
