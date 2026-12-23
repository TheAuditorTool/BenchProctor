# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from http.cookies import Morsel
from fastapi.responses import JSONResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/confirm")
async def confirm_payouts(request: Request):
    field = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    reader = make_reader(field)
    data = reader()
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', morsel.OutputString())
    return resp
