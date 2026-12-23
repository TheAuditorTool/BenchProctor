# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/departments/cancel")
async def cancel_departments(request: Request):
    column = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:cancel_departments',)) or {'value': ''})['value']
    def normalize(value):
        return value.strip()
    data = normalize(column)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}


@router.post("/departments/cancel/draft")
async def store_cancel_departments(request: Request):
    paragraph_leaf = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:cancel_departments', paragraph_leaf))
    return JSONResponse({'saved': True}, status_code=200)
