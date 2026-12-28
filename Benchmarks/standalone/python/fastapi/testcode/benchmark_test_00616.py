# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


router = APIRouter()


async def publish_prices(request: Request):
    summary = (await request.form()).get('multipart_field', '')
    data = '%s' % (summary,)
    token = os.urandom(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/prices/publish", publish_prices, methods=["POST"])
