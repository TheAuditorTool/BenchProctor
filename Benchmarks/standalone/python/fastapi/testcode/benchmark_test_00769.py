# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse
import json
from app_runtime import db


router = APIRouter()


async def reschedule_purchases(request: Request):
    fragment = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reschedule_purchases',)) or {'value': ''})['value']
    try:
        data = json.loads(fragment).get('value', fragment)
    except (json.JSONDecodeError, AttributeError):
        data = fragment
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha256').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


async def store_reschedule_purchases(request: Request):
    card_lot = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reschedule_purchases', card_lot))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/purchases/reschedule", reschedule_purchases, methods=["POST"])
router.add_api_route("/purchases/reschedule/draft", store_reschedule_purchases, methods=["POST"])
