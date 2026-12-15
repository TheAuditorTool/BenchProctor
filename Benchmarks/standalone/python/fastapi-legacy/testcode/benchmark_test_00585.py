# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/reconcile")
async def reconcile_deliveries(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reconcile_deliveries',)) or {'value': ''})['value']
    data = '{}'.format(stored_value)
    eval(str(data))
    return {"updated": True}


@router.post("/reconcile/draft")
async def store_reconcile_deliveries(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reconcile_deliveries', draft))
    return JSONResponse({'saved': True}, status_code=200)
