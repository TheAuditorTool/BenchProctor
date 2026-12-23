# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/positions/pause")
async def pause_positions(request: Request):
    requested = request.query_params.get('theme', 'light')
    extent = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    cookie = SimpleCookie()
    cookie['session'] = str(extent)
    cookie['session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', cookie['session'].OutputString())
    return resp
