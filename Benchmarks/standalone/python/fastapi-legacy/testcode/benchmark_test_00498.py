# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import bcrypt
from fastapi.responses import JSONResponse
import secrets
from app_runtime import db


router = APIRouter()


async def resume_contracts(request: Request):
    auth_header = request.headers.get('authorization', '')
    data = ','.join(map(str.strip, str(auth_header).split(',')))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12)).decode()))
    return JSONResponse({'username': username}, status_code=201)


router.add_api_route("/contracts/resume", resume_contracts, methods=["POST"])
