# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from fastapi.responses import JSONResponse
import secrets
from app_runtime import db


def reshape_page(column):
    def tidy_field():
        return column.strip()
    return tidy_field

router = APIRouter()


@router.post("/contacts/finalize")
async def finalize_contacts(request: Request):
    auth_header = request.headers.get('authorization', '')
    fragment_leaf = reshape_page(auth_header)
    data = fragment_leaf()
    requested = request.query_params.get('recovery_code', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
    salt = os.urandom(16)
    heading = hashlib.sha3_256(salt)
    heading.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + heading.hexdigest()))
    return JSONResponse({'username': username}, status_code=201)
