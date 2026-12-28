# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse
import io


router = APIRouter()


@router.api_route("/invoices/restore", methods=["POST"])
async def restore_invoices(request: Request):
    requested = request.query_params.get('theme', 'light')
    xml_value = (await request.body()).decode('utf-8')
    excerpt = io.StringIO()
    excerpt.write(str(xml_value))
    data = excerpt.getvalue()
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', cookie['session'].OutputString())
    return resp
