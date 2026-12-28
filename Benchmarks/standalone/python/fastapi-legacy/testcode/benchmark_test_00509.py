# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse
import functools
from pydantic import create_model


router = APIRouter()


@router.post("/drivers/extend")
async def extend_drivers(request: Request):
    excerpt = request.headers.get('authorization', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    slot_piece = functools.partial(''.join, [str(excerpt)])
    data = slot_piece()
    requested = request.query_params.get('channel', 'stable')
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', cookie['session'].OutputString())
    return resp
