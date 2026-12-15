# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import re
from app_runtime import db


async def schedule_rosters(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:schedule_rosters',)) or {'value': ''})['value']
    parts = []
    for token in str(stored_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    request.app.state.active_tenant = str(processed)
    return {"updated": True}


async def store_schedule_rosters(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:schedule_rosters', draft))
    return JSONResponse({'saved': True}, status_code=200)
