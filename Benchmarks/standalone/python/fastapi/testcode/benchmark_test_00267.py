# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/pledges/finalize")
async def finalize_pledges(request: Request):
    chunk = request.headers.get('x-custom-header', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = bytes.fromhex(chunk).decode('utf-8', 'ignore')
    token = os.urandom(32).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
