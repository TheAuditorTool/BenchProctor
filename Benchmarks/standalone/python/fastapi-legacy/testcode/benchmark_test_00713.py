# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.parse
from fastapi.responses import JSONResponse
import json


async def plan_fleets(request: Request):
    posting = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    extent_stack = []
    for portion in str(posting).split(','):
        extent_stack.append(portion.strip())
    data = ','.join(extent_stack)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
