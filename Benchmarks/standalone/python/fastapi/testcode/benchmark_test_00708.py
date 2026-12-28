# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import re
from app_runtime import db


async def tally_inspections(request: Request):
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    sheet = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:tally_inspections',)) or {'value': ''})['value']
    request.app.state.active_tenant = str(sheet)
    return {"updated": True, "sort": requested}


async def store_tally_inspections(request: Request):
    fragment_strip = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:tally_inspections', fragment_strip))
    return JSONResponse({'saved': True}, status_code=200)
