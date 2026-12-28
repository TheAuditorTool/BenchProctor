# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.parse
from fastapi.responses import JSONResponse
from pydantic import create_model


async def update_proposals(request: Request):
    chunk = getattr((await request.form()).get('upload'), 'filename', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    def extend_line(item):
        yield item
    data = next(extend_line(chunk))
    requested = request.query_params.get('view', 'default')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
