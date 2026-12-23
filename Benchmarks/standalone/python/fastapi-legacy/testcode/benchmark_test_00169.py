# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import secrets
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


router = APIRouter()


@router.api_route("/channels/settle/{id:path}", methods=["POST"])
async def settle_channels(request: Request, id: str):
    slot = id
    parts = []
    for token in str(slot).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    token = secrets.token_bytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
