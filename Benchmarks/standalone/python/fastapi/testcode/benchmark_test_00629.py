# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/registrations/unlock")
async def unlock_registrations(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:unlock_registrations',)) or {'value': ''})['value']
    if stored_value:
        data = stored_value
    else:
        data = ''
    return HTMLResponse(Environment(autoescape=True).from_string('{{ value }}').render(value=data))


@router.post("/registrations/unlock/draft")
async def store_unlock_registrations(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:unlock_registrations', draft))
    return JSONResponse({'saved': True}, status_code=200)
