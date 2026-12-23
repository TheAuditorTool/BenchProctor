# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


router = APIRouter()


@router.api_route("/registrations/reschedule/{id:path}", methods=["POST"])
async def reschedule_registrations(request: Request, id: str):
    element = id
    parts = []
    for token in str(element).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    token = random.randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
