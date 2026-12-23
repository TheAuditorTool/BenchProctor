# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import base64
from fastapi.responses import JSONResponse
import json
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def notify_deliveries(request: Request):
    strip = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    try:
        data = json.loads(strip).get('value', strip)
    except (json.JSONDecodeError, AttributeError):
        data = strip
    chars = list(base64.b32encode(os.urandom(20)).decode())
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/deliveries/notify", notify_deliveries, methods=["POST"])
