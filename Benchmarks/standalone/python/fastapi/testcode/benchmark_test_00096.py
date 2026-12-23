# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/badges/price", methods=["POST"])
async def price_badges(request: Request):
    memo = request.cookies.get('session_token', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    def reshape_record(part_slip):
        yield part_slip
    data = next(reshape_record(memo))
    token = '%032x' % random.SystemRandom().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
