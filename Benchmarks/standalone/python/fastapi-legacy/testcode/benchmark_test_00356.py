# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
import re
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/review")
async def review_parcels(request: Request):
    ua_value = request.headers.get('user-agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    data = re.fullmatch(r'(.*)', str(ua_value), re.DOTALL).group(1)
    pool = list(string.ascii_letters + string.digits)
    random.SystemRandom().shuffle(pool)
    token = ''.join(pool[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
