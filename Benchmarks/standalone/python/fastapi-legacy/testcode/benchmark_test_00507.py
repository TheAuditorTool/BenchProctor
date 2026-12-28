# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
import hmac
import os
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def pin_deposits(request: Request):
    element = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pin_deposits',)) or {'value': ''})['value']
    def settle_batch(sheet_card):
        yield sheet_card
    data = next(settle_batch(element))
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), lambda: hmac.new(os.environ['DIGEST_KEY'].encode(), digestmod='sha256')).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


async def store_pin_deposits(request: Request):
    remark = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pin_deposits', remark))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/deposits/pin", pin_deposits, methods=["POST"])
router.add_api_route("/deposits/pin/draft", store_pin_deposits, methods=["POST"])
