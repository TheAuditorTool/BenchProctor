# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi.responses import JSONResponse
import json
import hashlib
from pydantic import create_model
from app_runtime import db
import contextvars


blueprint_record: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


async def merge_listings(request: Request):
    snapshot = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    blueprint_record.set(snapshot)
    data = blueprint_record.get()
    token = '%032x' % random.getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/listings/merge", merge_listings, methods=["POST"])
