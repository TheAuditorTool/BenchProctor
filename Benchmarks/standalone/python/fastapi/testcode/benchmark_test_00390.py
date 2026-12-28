# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import hmac
from fastapi.responses import JSONResponse
import os
import secrets
import base64
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/payouts/activate", methods=["POST"])
async def activate_payouts(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = [item for item in [raw_body, None] if item is not None][0]
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', base64.b64encode(peppered.digest()), salt, 600000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    return JSONResponse({'username': username}, status_code=201)
