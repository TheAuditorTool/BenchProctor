# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.parse
from http.cookies import Morsel
from fastapi import Form
from fastapi.responses import JSONResponse


async def price_leases(request: Request, field: str = Form('')):
    field_value = field
    data, _sep, _rest = str(field_value).partition('\x00')
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', morsel.OutputString())
    return resp
