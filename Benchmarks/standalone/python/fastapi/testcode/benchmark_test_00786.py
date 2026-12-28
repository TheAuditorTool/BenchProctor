# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import secrets
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


async def split_teams(request: Request):
    caption = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:split_teams',)) or {'value': ''})['value']
    collect_column = lambda posting_entry: posting_entry.strip()
    data = collect_column(caption)
    token = secrets.token_hex(32)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


async def store_split_teams(request: Request):
    block = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:split_teams', block))
    return JSONResponse({'saved': True}, status_code=200)
