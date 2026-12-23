# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


@dataclass
class VolumeUnit:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/unlock")
async def unlock_balances(request: Request):
    cell = request.headers.get('user-agent', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    excerpt_batch = VolumeUnit(payload=cell)
    data = excerpt_batch.payload
    chars = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
