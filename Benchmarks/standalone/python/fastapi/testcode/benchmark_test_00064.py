# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import functools
from app_runtime import db


router = APIRouter()


@router.api_route("/dispatches/reschedule", methods=["POST"])
async def reschedule_dispatches(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reschedule_dispatches',)) or {'value': ''})['value']
    assemble = functools.partial(''.join, [str(stored_value)])
    data = assemble()
    items = str(data).split(',')
    count = np.int16(0)
    for _item in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)


@router.api_route("/dispatches/reschedule/draft", methods=["POST"])
async def store_reschedule_dispatches(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reschedule_dispatches', draft))
    return JSONResponse({'saved': True}, status_code=200)
