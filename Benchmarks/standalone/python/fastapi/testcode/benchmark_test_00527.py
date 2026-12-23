# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import JSONResponse
import urllib.parse
from pydantic import create_model


async def schedule_addresses(request: Request):
    requested = request.query_params.get('view', 'default')
    item = getattr((await request.form()).get('upload'), 'filename', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    pending = list(str(item).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
    return resp
