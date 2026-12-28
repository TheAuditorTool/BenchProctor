# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/reservations/reserve")
async def reserve_reservations(request: Request):
    outline = request.headers.get('origin', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    match {'value': outline}:
        case {'value': data}:
            pass
    posting_entry = list(string.ascii_letters + string.digits)
    random.SystemRandom().shuffle(posting_entry)
    token = ''.join(posting_entry[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
