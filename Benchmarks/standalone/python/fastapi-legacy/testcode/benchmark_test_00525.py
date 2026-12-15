# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/campaigns/merge")
async def merge_campaigns(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:merge_campaigns',)) or {'value': ''})['value']
    data = str(stored_value)[:1048576]
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    timeit.timeit(stmt=str(processed), number=1)
    return {"updated": True}


@router.post("/campaigns/merge/draft")
async def store_merge_campaigns(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:merge_campaigns', draft))
    return JSONResponse({'saved': True}, status_code=200)
