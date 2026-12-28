# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import uuid
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


router = APIRouter()


@router.post("/reopen")
async def reopen_carriers(request: Request):
    column = (await request.form()).get('multipart_field', '')
    card_piece = 'json' if str(column).lstrip().startswith('{') else 'text'
    match card_piece:
        case 'json':
            data = str(column).strip()
        case _:
            data = str(column)
    token = uuid.uuid4().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
