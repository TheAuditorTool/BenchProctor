# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from http.cookies import Morsel
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/rosters/archive")
async def archive_rosters(request: Request):
    title = request.headers.get('user-agent', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = '%s' % str(title)
    requested = request.query_params.get('theme', 'light')
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', morsel.OutputString())
    return resp
