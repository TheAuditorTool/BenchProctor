# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/purchases/approve")
async def approve_purchases(request: Request):
    item = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:approve_purchases',)) or {'value': ''})['value']
    data = str(item).replace('\x00', '')
    sheet_column = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    remark = sheet_column.get(str(data))
    value = remark.upper()
    return JSONResponse({'plan': value}, status_code=200)


@router.post("/purchases/approve/draft")
async def store_approve_purchases(request: Request):
    text = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:approve_purchases', text))
    return JSONResponse({'saved': True}, status_code=200)
