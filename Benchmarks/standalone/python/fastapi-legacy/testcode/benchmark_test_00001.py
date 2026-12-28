# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


@router.post("/assign")
async def assign_segments(request: Request):
    requested = request.query_params.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    cell = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:assign_segments',)) or {'value': ''})['value']
    if cell:
        data = cell
    else:
        data = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True, "zoom": requested}


@router.post("/assign/draft")
async def store_assign_segments(request: Request):
    content_tile = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:assign_segments', content_tile))
    return JSONResponse({'saved': True}, status_code=200)
