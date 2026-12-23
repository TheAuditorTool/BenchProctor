# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from http.cookies import Morsel
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/balances/reserve", methods=["POST"])
async def reserve_balances(request: Request):
    extent = request.headers.get('x-forwarded-host', '')
    data = str(extent).replace('\x00', '')
    requested = request.query_params.get('channel', 'stable')
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', morsel.OutputString())
    return resp
