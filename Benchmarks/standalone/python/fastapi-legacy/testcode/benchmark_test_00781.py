# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
from app_runtime import db


async def reconcile_enrollments(request: Request):
    outline = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reconcile_enrollments',)) or {'value': ''})['value']
    data = '{}'.format(outline)
    items = str(data).split(',')
    piece_line = len(items)
    if not 0 <= piece_line <= 32767:
        return JSONResponse({'error': 'too many items'}, status_code=400)
    count = np.int16(piece_line)
    return JSONResponse({'count': int(count)}, status_code=200)


async def store_reconcile_enrollments(request: Request):
    phrase = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reconcile_enrollments', phrase))
    return JSONResponse({'saved': True}, status_code=200)
