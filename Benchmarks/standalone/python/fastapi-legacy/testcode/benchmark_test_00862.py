# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/cancel")
async def cancel_loans(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    data = f'{cookie_value!s}'
    token = '%032x' % random.SystemRandom().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
