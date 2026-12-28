# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
import json


router = APIRouter()


async def archive_portfolios(request: Request):
    title = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    record_field = []
    for section in str(title).split(','):
        record_field.append(section.strip())
    data = ','.join(record_field)
    requested = request.query_params.get('theme', 'light')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp


router.add_api_route("/portfolios/archive", archive_portfolios, methods=["POST"])
