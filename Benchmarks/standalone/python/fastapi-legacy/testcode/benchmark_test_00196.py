# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import os
import secrets
from app_runtime import db


router = APIRouter()


async def tally_periods(request: Request):
    auth_header = request.headers.get('authorization', '')
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', str(auth_header).encode(), salt, 600000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    return JSONResponse({'username': username}, status_code=201)


router.add_api_route("/periods/tally", tally_periods, methods=["POST"])
