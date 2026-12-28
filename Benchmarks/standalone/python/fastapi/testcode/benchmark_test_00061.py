# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def reopen_menus(request: Request):
    tile = getattr((await request.form()).get('upload'), 'filename', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    def convert_lot(item):
        yield item
    data = next(convert_lot(tile))
    requested = request.query_params.get('view', 'default')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp


router.add_api_route("/menus/reopen", reopen_menus, methods=["POST"])
