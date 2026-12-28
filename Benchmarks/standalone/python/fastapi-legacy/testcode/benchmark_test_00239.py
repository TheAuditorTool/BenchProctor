# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse
import functools
from pydantic import create_model


async def hold_prices(request: Request):
    section = request.headers.get('authorization', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    notice_record = functools.partial(''.join, [str(section)])
    data = notice_record()
    requested = request.query_params.get('channel', 'stable')
    cookie = SimpleCookie()
    cookie['__Host-session'] = str(data)
    cookie['__Host-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', cookie['__Host-session'].OutputString())
    return resp
