# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
from app_runtime import db


async def reserve_plans(request: Request):
    remark = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reserve_plans',)) or {'value': ''})['value']
    clause_page = {'value': '', 'mode': 'plain'} | {'value': remark}
    data = clause_page['value']
    items = str(data).split(',')
    count = np.int16(0)
    for fragment in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)


async def store_reserve_plans(request: Request):
    chunk = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reserve_plans', chunk))
    return JSONResponse({'saved': True}, status_code=200)
