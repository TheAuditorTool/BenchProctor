# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/packages/confirm", methods=["POST"])
async def confirm_packages(request: Request):
    detail = request.headers.get('user-agent', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    pending = list(str(detail).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    requested = request.query_params.get('theme', 'light')
    cookie = SimpleCookie()
    cookie['__Secure-session'] = str(data)
    cookie['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', cookie['__Secure-session'].OutputString())
    return resp
