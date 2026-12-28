# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.parse
from fastapi.responses import JSONResponse
from app_runtime import db


async def schedule_programs(request: Request):
    title = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:schedule_programs',)) or {'value': ''})['value']
    data = ','.join(map(str.strip, str(title).split(',')))
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})


async def store_schedule_programs(request: Request):
    text_unit = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:schedule_programs', text_unit))
    return JSONResponse({'saved': True}, status_code=200)
