# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import json
import hashlib
from pydantic import create_model
from app_runtime import db
import contextvars


motif_slip: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/show")
async def show_shipments(request: Request):
    listing = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    motif_slip.set(listing)
    data = motif_slip.get()
    token = os.urandom(32).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
