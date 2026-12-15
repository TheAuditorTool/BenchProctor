# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app_runtime import db
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

async def duplicate_allocations(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:duplicate_allocations',)) or {'value': ''})['value']
    data, _sep, _rest = str(stored_value).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(processed) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)


async def store_duplicate_allocations(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:duplicate_allocations', draft))
    return JSONResponse({'saved': True}, status_code=200)
