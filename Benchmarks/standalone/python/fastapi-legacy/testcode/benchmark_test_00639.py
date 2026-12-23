# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse
from pydantic import create_model


async def restore_periods(request: Request, id: str):
    listing = id
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    lay_row = lambda outline_group: outline_group.strip()
    data = lay_row(listing)
    requested = request.query_params.get('locale', 'en_US')
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', cookie['session'].OutputString())
    return resp
