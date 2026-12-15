# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from app_runtime import db, db_conn


async def settle_memberships(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:settle_memberships',)) or {'value': ''})['value']
    data = stored_value if stored_value else 'default'
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True}


async def store_settle_memberships(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:settle_memberships', draft))
    return JSONResponse({'saved': True}, status_code=200)
