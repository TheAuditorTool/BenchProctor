# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


router = APIRouter()


@router.post("/publish")
async def publish_invoices(request: Request):
    sample = request.headers.get('host', '')
    parts = []
    for token in str(sample).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    chars = random.SystemRandom().choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
