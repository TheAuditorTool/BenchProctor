# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import secrets
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import json
import hashlib
from app_runtime import db


class DocketPiece(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/confirm")
async def confirm_deposits(request: Request, req: DocketPiece):
    outline = req.payload
    try:
        data = json.loads(outline).get('value', outline)
    except (json.JSONDecodeError, AttributeError):
        data = outline
    token = '%032x' % secrets.randbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
