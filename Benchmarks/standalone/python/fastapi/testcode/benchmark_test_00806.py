# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import secrets
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/finalize")
async def finalize_campaigns(request: Request):
    memo = request.headers.get('x-forwarded-host', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    subject_strip = str(memo).split(',')
    data = ' '.join(subject_strip)
    token = secrets.token_bytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
