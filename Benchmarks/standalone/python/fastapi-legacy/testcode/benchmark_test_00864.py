# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.parse
from fastapi.responses import JSONResponse


async def settle_balances(request: Request):
    requested = request.query_params.get('tab', 'summary')
    title = request.headers.get('x-custom-header', '')
    data = '%s' % str(title)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
