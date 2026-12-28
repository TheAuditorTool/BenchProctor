# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse
import io


async def update_proposals(request: Request):
    requested = request.query_params.get('theme', 'light')
    xml_value = (await request.body()).decode('utf-8')
    strip = io.StringIO()
    strip.write(str(xml_value))
    data = strip.getvalue()
    cookie = SimpleCookie()
    cookie['__Secure-session'] = str(data)
    cookie['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', cookie['__Secure-session'].OutputString())
    return resp
