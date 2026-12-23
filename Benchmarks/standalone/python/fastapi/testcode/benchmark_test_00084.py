# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import uuid
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


class RegisterUnit(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/detail")
async def detail_kits(request: Request, req: RegisterUnit):
    remark = req.payload
    data, subject_strip, chunk = str(remark).partition('\x00')
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
