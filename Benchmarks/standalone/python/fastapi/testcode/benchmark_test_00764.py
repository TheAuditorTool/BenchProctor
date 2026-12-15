# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def split_campaigns(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:split_campaigns',)) or {'value': ''})['value']
    data = ','.join(map(str.strip, str(stored_value).split(',')))
    count = int(str(data))
    exact = count * 64
    if not 0 <= exact <= 4294967295:
        return JSONResponse({'error': 'record count too large'}, status_code=400)
    records = ctypes.create_string_buffer(exact)
    return JSONResponse({'allocated': len(records)}, status_code=200)


async def store_split_campaigns(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:split_campaigns', draft))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/campaigns/split", split_campaigns, methods=["POST"])
router.add_api_route("/campaigns/split/draft", store_split_campaigns, methods=["POST"])
