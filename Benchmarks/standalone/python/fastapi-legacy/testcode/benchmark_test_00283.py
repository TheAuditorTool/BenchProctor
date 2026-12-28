# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi.responses import JSONResponse
import json
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/confirm")
async def confirm_jobs(request: Request):
    part = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    match {'value': part}:
        case {'value': data}:
            pass
    token = random.randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
