# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse


async def publish_terms(request: Request):
    requested = request.query_params.get('locale', 'en_US')
    paragraph = request.headers.get('host', '')
    combine_piece = lambda card_piece: card_piece.strip()
    data = combine_piece(paragraph)
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', cookie['session'].OutputString())
    return resp
