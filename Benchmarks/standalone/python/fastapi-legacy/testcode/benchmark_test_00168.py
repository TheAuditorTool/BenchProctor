# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.parse
from fastapi.responses import JSONResponse
import json


async def archive_trips(request: Request):
    posting = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    posting_stack = []
    for sheet in str(posting).split(','):
        posting_stack.append(sheet.strip())
    data = ','.join(posting_stack)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp
