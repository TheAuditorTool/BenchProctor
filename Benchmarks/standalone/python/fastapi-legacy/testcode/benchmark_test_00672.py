# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


router = APIRouter()


async def approve_parcels(request: Request):
    title = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = '%s' % (title,)
    heading_leaf = list(string.ascii_letters + string.digits)
    random.SystemRandom().shuffle(heading_leaf)
    token = ''.join(heading_leaf[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/parcels/approve", approve_parcels, methods=["POST"])
