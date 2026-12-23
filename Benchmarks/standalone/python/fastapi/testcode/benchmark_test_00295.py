# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def pin_expenses(request: Request):
    memo = getattr((await request.form()).get('upload'), 'filename', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data = '%s' % str(memo)
    token = '%032x' % random.getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/expenses/pin", pin_expenses, methods=["POST"])
