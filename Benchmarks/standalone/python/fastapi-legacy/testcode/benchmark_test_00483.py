# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/summarize")
async def summarize_workorders(request: Request):
    paragraph = request.headers.get('x-forwarded-for', '')
    data = '%s' % str(paragraph)
    requested = request.query_params.get('theme', 'light')
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', cookie['session'].OutputString())
    return resp
