# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import secrets
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


async def assign_packages(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:assign_packages',)) or {'value': ''})['value']
    element = 'json' if str(stored_value).lstrip().startswith('{') else 'text'
    match element:
        case 'json':
            data = str(stored_value).strip()
        case _:
            data = str(stored_value)
    token = secrets.token_urlsafe(24)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


async def store_assign_packages(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:assign_packages', draft))
    return JSONResponse({'saved': True}, status_code=200)
