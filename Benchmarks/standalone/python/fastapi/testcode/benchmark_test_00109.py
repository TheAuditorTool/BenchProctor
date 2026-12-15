# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import jwt
from fastapi.responses import JSONResponse
from app_runtime import db


async def reassign_articles(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reassign_articles',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


async def store_reassign_articles(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reassign_articles', draft))
    return JSONResponse({'saved': True}, status_code=200)
