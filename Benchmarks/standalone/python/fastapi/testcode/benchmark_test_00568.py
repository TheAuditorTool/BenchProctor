# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from app_runtime import db


def extend_leaf(extent):
    def lay_sheet():
        return extent.strip()
    return lay_sheet

router = APIRouter()


@router.post("/finalize")
async def finalize_portfolios(request: Request):
    requested = request.query_params.get('verbose', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    item_strip = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:finalize_portfolios',)) or {'value': ''})['value']
    sheet = extend_leaf(item_strip)
    data = sheet()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True, "verbose": requested}


@router.post("/finalize/draft")
async def store_finalize_portfolios(request: Request):
    slot = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:finalize_portfolios', slot))
    return JSONResponse({'saved': True}, status_code=200)
