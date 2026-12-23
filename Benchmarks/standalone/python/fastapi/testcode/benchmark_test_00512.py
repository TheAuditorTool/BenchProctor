# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/notify")
async def notify_terms(request: Request):
    piece = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:notify_terms',)) or {'value': ''})['value']
    def collect_entry(item):
        yield item
    data = next(collect_entry(piece))
    request.session.update({'data': str(data)})
    return {"updated": True}


@router.post("/notify/draft")
async def store_notify_terms(request: Request):
    quote_field = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:notify_terms', quote_field))
    return JSONResponse({'saved': True}, status_code=200)
