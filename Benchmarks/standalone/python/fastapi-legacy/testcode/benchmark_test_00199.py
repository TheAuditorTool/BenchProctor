# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import secrets
from fastapi.responses import JSONResponse
import hashlib
import io
from app_runtime import db


router = APIRouter()


@router.post("/assign/{id:path}")
async def assign_departments(request: Request, id: str):
    path_value = id
    buffer = io.StringIO()
    buffer.write(str(path_value))
    data = buffer.getvalue()
    token = '%06d' % secrets.randbelow(1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
