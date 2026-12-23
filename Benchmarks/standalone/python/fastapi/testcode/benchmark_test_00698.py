# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import secrets
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def activate_channels(request: Request):
    remark = request.headers.get('x-forwarded-host', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    token = '%032x' % secrets.randbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(remark), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/channels/activate", activate_channels, methods=["POST"])
