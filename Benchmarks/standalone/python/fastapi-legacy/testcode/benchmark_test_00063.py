# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from app_runtime import db
import contextvars


theme_leaf: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def lock_invoices(request: Request):
    requested = request.query_params.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    phrase = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_invoices',)) or {'value': ''})['value']
    theme_leaf.set(phrase)
    data = theme_leaf.get()
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    exec(str(data))
    return {"updated": True, "expand": requested}


async def store_lock_invoices(request: Request):
    passage_tile = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_invoices', passage_tile))
    return JSONResponse({'saved': True}, status_code=200)
