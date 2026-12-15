# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from http.cookies import Morsel
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/transfers/list", methods=["POST"])
async def list_transfers(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    if auth_header:
        data = auth_header
    else:
        data = ''
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', morsel.OutputString())
    return resp
