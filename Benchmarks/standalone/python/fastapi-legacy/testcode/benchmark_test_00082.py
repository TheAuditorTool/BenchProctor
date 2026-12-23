# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse
from pydantic import create_model


async def pause_prescriptions(request: Request, id: str):
    listing = id
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    gather_line = lambda column_block: column_block.strip()
    data = gather_line(listing)
    requested = request.query_params.get('locale', 'en_US')
    cookie = SimpleCookie()
    cookie['__Host-session'] = str(data)
    cookie['__Host-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', cookie['__Host-session'].OutputString())
    return resp
