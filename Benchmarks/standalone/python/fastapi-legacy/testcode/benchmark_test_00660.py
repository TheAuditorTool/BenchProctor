# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import uuid
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


router = APIRouter()


@router.post("/trainings/settle")
async def settle_trainings(request: Request):
    sample = (await request.body()).decode('utf-8')
    data = '{}'.format(sample)
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
