# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.parse
from fastapi.responses import JSONResponse


async def restore_drivers(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    options = {'value': '', 'mode': 'plain'} | {'value': header_value}
    data = options['value']
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
