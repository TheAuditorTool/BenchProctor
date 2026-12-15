# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/registrations/lock")
async def lock_registrations(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_registrations',)) or {'value': ''})['value']
    if stored_value:
        data = stored_value
    else:
        data = ''
    return HTMLResponse('<div>' + str(data) + '</div>')


@router.post("/registrations/lock/draft")
async def store_lock_registrations(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_registrations', draft))
    return JSONResponse({'saved': True}, status_code=200)
