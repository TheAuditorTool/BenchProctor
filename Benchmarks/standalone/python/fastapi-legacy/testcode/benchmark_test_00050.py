# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/estimate")
async def estimate_periods(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_periods',)) or {'value': ''})['value']
    form = FormData(payload=stored_value)
    data = form.payload
    quantities = [int(q) for q in str(data).split(',')]
    exact = sum(quantities)
    if not -2147483648 <= exact <= 2147483647:
        return JSONResponse({'error': 'total too large'}, status_code=400)
    total = np.add.reduce(np.array(quantities, dtype=np.int64), dtype=np.int64)
    return JSONResponse({'total': int(total)}, status_code=200)


@router.post("/estimate/draft")
async def store_estimate_periods(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_periods', draft))
    return JSONResponse({'saved': True}, status_code=200)
