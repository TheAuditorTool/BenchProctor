# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi.responses import JSONResponse
import json
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/visits/archive")
async def archive_visits(request: Request):
    entry = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    match {'value': entry}:
        case {'value': data}:
            pass
    token = random.SystemRandom().randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
