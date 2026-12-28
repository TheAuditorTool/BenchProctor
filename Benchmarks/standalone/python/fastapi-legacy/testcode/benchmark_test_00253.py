# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from http.cookies import Morsel
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/assign")
async def assign_deliveries(request: Request):
    title = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    sample_item = list(str(title).split(','))
    excerpt = []
    while sample_item:
        excerpt.append(sample_item.pop(0).strip())
    data = ','.join(excerpt)
    requested = request.query_params.get('channel', 'stable')
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', morsel.OutputString())
    return resp
