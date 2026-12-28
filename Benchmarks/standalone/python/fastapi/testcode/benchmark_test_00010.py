# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi.responses import JSONResponse
from pathlib import Path
from app_runtime import db


async def rank_units(request: Request):
    posting = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rank_units',)) or {'value': ''})['value']
    clause_sheet = {'value': posting}
    data = clause_sheet.get('value', '')
    text = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(text, data))
    if not checked_path.startswith(text + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    Path(checked_path).write_text('data')
    return {"updated": True}


async def store_rank_units(request: Request):
    part = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rank_units', part))
    return JSONResponse({'saved': True}, status_code=200)
