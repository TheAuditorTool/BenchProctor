# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from fastapi.responses import JSONResponse
import secrets
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def settle_balances(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = '%s' % (raw_body,)
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.scrypt(str(data).encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28).hex()))
    return JSONResponse({'username': username}, status_code=201)


router.add_api_route("/balances/settle", settle_balances, methods=["POST"])
