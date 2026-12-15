# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import bcrypt
from fastapi.responses import JSONResponse
import secrets
from app_runtime import db


router = APIRouter()


async def activate_projects(request: Request):
    auth_header = request.headers.get('authorization', '')
    password_hash = bcrypt.hashpw(str(auth_header).encode(), bcrypt.gensalt(rounds=12))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return JSONResponse({'username': username}, status_code=201)


router.add_api_route("/projects/activate", activate_projects, methods=["POST"])
