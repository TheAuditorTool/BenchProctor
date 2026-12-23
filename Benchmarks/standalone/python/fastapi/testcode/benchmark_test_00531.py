# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse
from pydantic import create_model


async def merge_customers(request: Request):
    sentence = request.headers.get('user-agent', '')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    pending = list(str(sentence).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    requested = request.query_params.get('theme', 'light')
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', cookie['session'].OutputString())
    return resp
