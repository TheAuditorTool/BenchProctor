# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pathlib import Path
from app_runtime import db


router = APIRouter()


@router.post("/addresses/lock")
async def lock_addresses(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_addresses',)) or {'value': ''})['value']
    data = '%s' % (stored_value,)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if data not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + data
    Path(checked_path).write_text('data')
    return {"updated": True}


@router.post("/addresses/lock/draft")
async def store_lock_addresses(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_addresses', draft))
    return JSONResponse({'saved': True}, status_code=200)
