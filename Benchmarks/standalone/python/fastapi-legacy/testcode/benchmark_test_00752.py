# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import secrets
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


router = APIRouter()


@router.post("/list")
async def list_trainings(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = str(upload_text).replace('\x00', '')
    token = secrets.token_hex(32)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
