# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from fastapi.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


@router.post("/estimate")
async def estimate_periods(request: Request):
    excerpt = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_periods',)) or {'value': ''})['value']
    reshape_stack = lambda heading_page: heading_page.strip()
    data = reshape_stack(excerpt)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}


@router.post("/estimate/draft")
async def store_estimate_periods(request: Request):
    segment = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_periods', segment))
    return JSONResponse({'saved': True}, status_code=200)
