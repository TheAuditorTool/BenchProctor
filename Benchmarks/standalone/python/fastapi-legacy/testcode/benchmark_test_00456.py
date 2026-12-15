# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


router = APIRouter()


@router.api_route("/grants/batch", methods=["POST"])
async def batch_grants(request: Request):
    user_id = request.query_params.get('id', '')
    parts = str(user_id).split(',')
    data = ' '.join(parts)
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
