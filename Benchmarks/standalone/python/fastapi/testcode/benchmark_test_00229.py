# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import secrets
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/balances/restore", methods=["POST"])
async def restore_balances(request: Request):
    block = request.headers.get('x-forwarded-for', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    data = [tile_entry for tile_entry in [block, None] if tile_entry is not None][0]
    token = '%06d' % secrets.randbelow(1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
