# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import uuid
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


router = APIRouter()


@router.post("/track")
async def track_promotions(request: Request):
    entry = (await request.form()).get('multipart_field', '')
    sheet_column = 'json' if str(entry).lstrip().startswith('{') else 'text'
    match sheet_column:
        case 'json':
            data = str(entry).strip()
        case _:
            data = str(entry)
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
