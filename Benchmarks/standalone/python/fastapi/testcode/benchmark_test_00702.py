# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
from app_runtime import db


async def extend_registrations(request: Request):
    subject = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:extend_registrations',)) or {'value': ''})['value']
    tile_batch = {'value': '', 'mode': 'plain'} | {'value': subject}
    data = tile_batch['value']
    items = str(data).split(',')[:10000]
    count = np.int16(0)
    for cell in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)


async def store_extend_registrations(request: Request):
    notice = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:extend_registrations', notice))
    return JSONResponse({'saved': True}, status_code=200)
