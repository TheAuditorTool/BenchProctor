# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
import re
from app_runtime import db


router = APIRouter()


@router.api_route("/ratings/reschedule", methods=["POST"])
async def reschedule_ratings(request: Request):
    user_id = request.query_params.get('id', '')
    data = re.fullmatch(r'(.*)', str(user_id), re.DOTALL).group(1)
    pool = list(string.ascii_letters + string.digits)
    random.shuffle(pool)
    token = ''.join(pool[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
