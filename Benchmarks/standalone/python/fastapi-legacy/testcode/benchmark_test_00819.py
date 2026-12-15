# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import base64
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/fleets/resume")
async def resume_fleets(request: Request, req: UserInput):
    json_value = req.payload
    data = ','.join(map(str.strip, str(json_value).split(',')))
    chars = list(base64.b32encode(os.urandom(20)).decode())
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
