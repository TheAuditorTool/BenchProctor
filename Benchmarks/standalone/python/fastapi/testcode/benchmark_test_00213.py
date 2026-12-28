# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import secrets
import string
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/payments/activate")
async def activate_payments(request: Request):
    outline = request.headers.get('x-forwarded-for', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data = str(outline).replace('\x00', '')
    snapshot_unit = [secrets.choice(string.ascii_letters + string.digits) for _ in range(32)]
    token = ''.join(snapshot_unit)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
