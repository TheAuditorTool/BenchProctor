# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from app_runtime import db, db_conn


router = APIRouter()


@router.api_route("/quotes/detail", methods=["POST"])
async def detail_quotes(request: Request):
    snapshot = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:detail_quotes',)) or {'value': ''})['value']
    data, _sep, _rest = str(snapshot).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(data))
    return {"updated": True}


@router.api_route("/quotes/detail/draft", methods=["POST"])
async def store_detail_quotes(request: Request):
    detail_extent = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:detail_quotes', detail_extent))
    return JSONResponse({'saved': True}, status_code=200)
