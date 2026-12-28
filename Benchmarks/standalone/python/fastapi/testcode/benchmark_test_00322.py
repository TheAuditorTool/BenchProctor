# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def notify_assets(request: Request, id: str):
    note = id
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    data = [item for item in [note, None] if item is not None][0]
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', cookie['session'].OutputString())
    return resp


router.add_api_route("/assets/notify/{id:path}", notify_assets, methods=["POST"])
