# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import hmac
import bcrypt
from fastapi.responses import JSONResponse
import secrets
from app_runtime import db


router = APIRouter()


async def transfer_prescriptions(request: Request):
    auth_header = request.headers.get('authorization', '')
    data = str(auth_header).replace('\x00', '')
    requested = request.query_params.get('backup_phrase', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, peppered.hexdigest()))
    return JSONResponse({'username': username}, status_code=201)


router.add_api_route("/prescriptions/transfer", transfer_prescriptions, methods=["POST"])
