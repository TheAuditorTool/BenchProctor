# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from fastapi.responses import JSONResponse
import json
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def price_drivers(request: Request):
    snapshot = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    try:
        data = json.loads(snapshot).get('value', snapshot)
    except (json.JSONDecodeError, AttributeError):
        data = snapshot
    chars = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/drivers/price", price_drivers, methods=["POST"])
