# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import JSONResponse
import urllib.parse


async def update_orders(request: Request):
    requested = request.query_params.get('view', 'default')
    fragment = (await request.form()).get('multipart_field', '')
    heading_leaf = {'value': '', 'mode': 'plain'} | {'value': fragment}
    data = heading_leaf['value']
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
    return resp
