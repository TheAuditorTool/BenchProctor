# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import uuid
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/venues/list")
async def list_venues(request: Request):
    block = ((await request.form()).getlist('tags') or [''])[0]
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    caption_leaf = {'value': '', 'mode': 'plain'} | {'value': block}
    data = caption_leaf['value']
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
