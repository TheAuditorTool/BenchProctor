# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse


router = APIRouter()


async def finalize_subscriptions(request: Request):
    requested = request.query_params.get('locale', 'en_US')
    portion = request.headers.get('host', '')
    lay_field = lambda content_page: content_page.strip()
    data = lay_field(portion)
    cookie = SimpleCookie()
    cookie['__Secure-session'] = str(data)
    cookie['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', cookie['__Secure-session'].OutputString())
    return resp


router.add_api_route("/subscriptions/finalize", finalize_subscriptions, methods=["POST"])
