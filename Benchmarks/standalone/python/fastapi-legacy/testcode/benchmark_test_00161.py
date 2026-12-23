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


@router.post("/suspend")
async def suspend_dispatches(request: Request):
    posting = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    reader = make_reader(posting)
    data = reader()
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', morsel.OutputString())
    return resp
