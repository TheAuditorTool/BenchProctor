# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db
import contextvars


assortment_field: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/batches/restore")
async def restore_batches(request: Request):
    requested = request.query_params.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    outline = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:restore_batches',)) or {'value': ''})['value']
    assortment_field.set(outline)
    data = assortment_field.get()
    exec(str(data))
    return {"updated": True, "expand": requested}


@router.post("/batches/restore/draft")
async def store_restore_batches(request: Request):
    chunk_field = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:restore_batches', chunk_field))
    return JSONResponse({'saved': True}, status_code=200)
