# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def reassign_credits(request: Request):
    clause_strip = request.headers.get('x-forwarded-for', '')
    clause_strip = create_model('_RequestModel', value=(str | None, None))(value=clause_strip).value
    data = str(clause_strip).replace('\x00', '')
    element_block = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(element_block)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/credits/reassign", reassign_credits, methods=["POST"])
