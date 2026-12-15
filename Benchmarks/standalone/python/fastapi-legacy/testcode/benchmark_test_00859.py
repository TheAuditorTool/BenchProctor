# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/milestones/pause")
async def pause_milestones(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pause_milestones',)) or {'value': ''})['value']
    data = f'{stored_value!s}'
    cookie = SimpleCookie()
    cookie['__Secure-session'] = str(data)
    cookie['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', cookie['__Secure-session'].OutputString())
    return resp


@router.post("/milestones/pause/draft")
async def store_pause_milestones(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pause_milestones', draft))
    return JSONResponse({'saved': True}, status_code=200)
