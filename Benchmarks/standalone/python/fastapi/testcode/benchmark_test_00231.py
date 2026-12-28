# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse
from pydantic import create_model


async def cancel_branches(request: Request, id: str):
    chunk = id
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = [item for item in [chunk, None] if item is not None][0]
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', cookie['session'].OutputString())
    return resp
