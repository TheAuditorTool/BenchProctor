# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


class LogbookLeaf(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/discounts/reserve")
async def reserve_discounts(request: Request, req: LogbookLeaf):
    remark = req.payload
    data, subject_page, cell = str(remark).partition('\x00')
    token = os.urandom(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
