# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from http.cookies import Morsel
from fastapi.responses import JSONResponse


router = APIRouter()


async def list_prices(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    options = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = options['value']
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', morsel.OutputString())
    return resp


router.add_api_route("/prices/list", list_prices, methods=["POST"])
