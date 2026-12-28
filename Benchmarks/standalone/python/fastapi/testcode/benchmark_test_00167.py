# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


router = APIRouter()


async def approve_stores(request: Request):
    field = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:approve_stores',)) or {'value': ''})['value']
    tidy_field = lambda chunk_group: chunk_group.strip()
    data = tidy_field(field)
    token = '%032x' % random.getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


async def store_approve_stores(request: Request):
    summary = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:approve_stores', summary))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/stores/approve", approve_stores, methods=["POST"])
router.add_api_route("/stores/approve/draft", store_approve_stores, methods=["POST"])
