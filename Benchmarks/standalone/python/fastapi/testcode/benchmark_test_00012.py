# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import urllib.parse
from app_runtime import db


router = APIRouter()


@router.post("/expenses/transfer")
async def transfer_expenses(request: Request):
    page_column = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:transfer_expenses',)) or {'value': ''})['value']
    parts = str(page_column).split(',')
    data = ' '.join(parts)
    requested = request.query_params.get('view', 'default')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    return resp


@router.post("/expenses/transfer/draft")
async def store_transfer_expenses(request: Request):
    heading = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:transfer_expenses', heading))
    return JSONResponse({'saved': True}, status_code=200)
