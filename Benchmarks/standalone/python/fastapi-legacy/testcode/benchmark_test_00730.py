# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/subscriptions/duplicate", methods=["POST"])
async def duplicate_subscriptions(request: Request):
    listing = request.headers.get('user-agent', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    data = ' '.join(str(listing).split())
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
