# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import secrets
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/prices/reserve", methods=["POST"])
async def reserve_prices(request: Request):
    snapshot = request.headers.get('x-custom-header', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    token = secrets.token_hex(32)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(snapshot), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
