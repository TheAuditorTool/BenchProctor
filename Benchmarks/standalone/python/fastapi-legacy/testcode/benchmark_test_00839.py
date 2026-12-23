# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
from app_runtime import db


async def estimate_categories(request: Request):
    outline = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_categories',)) or {'value': ''})['value']
    data = '{}'.format(outline)
    items = str(data).split(',')
    count = np.int16(0)
    for element_unit in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)


async def store_estimate_categories(request: Request):
    element = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_categories', element))
    return JSONResponse({'saved': True}, status_code=200)
