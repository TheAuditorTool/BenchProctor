# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
import io
from app_runtime import db


router = APIRouter()


@router.post("/restore")
async def restore_clinics(request: Request):
    column = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:restore_clinics',)) or {'value': ''})['value']
    item_leaf = io.StringIO()
    item_leaf.write(str(column))
    data = item_leaf.getvalue()
    clause = shutil.which(str(data))
    if clause is None:
        return JSONResponse({'error': 'tool not installed'}, status_code=404)
    name = clause.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)


@router.post("/restore/draft")
async def store_restore_clinics(request: Request):
    posting = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:restore_clinics', posting))
    return JSONResponse({'saved': True}, status_code=200)
