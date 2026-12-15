# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/resume")
async def resume_inspections(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:resume_inspections',)) or {'value': ''})['value']
    data = '{}'.format(stored_value)
    items = str(data).split(',')
    count = np.int16(0)
    for _item in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)


@router.post("/resume/draft")
async def store_resume_inspections(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:resume_inspections', draft))
    return JSONResponse({'saved': True}, status_code=200)
