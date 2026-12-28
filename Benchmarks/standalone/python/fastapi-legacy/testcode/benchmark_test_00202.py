# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import base64
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def approve_memberships(request: Request):
    part = request.cookies.get('session_token', '')
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    pending = list(str(part).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    chars = list(base64.b32encode(os.urandom(20)).decode())
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/memberships/approve", approve_memberships, methods=["POST"])
