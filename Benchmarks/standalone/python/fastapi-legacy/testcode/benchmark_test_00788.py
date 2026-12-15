# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/close")
async def close_transfers(request: Request, req: UserInput):
    json_value = req.payload
    data, _sep, _rest = str(json_value).partition('\x00')
    pool = list(string.ascii_letters + string.digits)
    random.shuffle(pool)
    token = ''.join(pool[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
