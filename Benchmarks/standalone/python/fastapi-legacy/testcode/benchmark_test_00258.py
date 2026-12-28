# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/leads/suspend")
async def suspend_leads(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    cookie = SimpleCookie()
    cookie['session'] = str(xml_value)
    cookie['session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', cookie['session'].OutputString())
    return resp
