# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from http.cookies import Morsel
from fastapi.responses import JSONResponse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def suspend_payments(request: Request):
    field = getattr((await request.form()).get('upload'), 'filename', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    reader = make_reader(field)
    data = reader()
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


router.add_api_route("/payments/suspend", suspend_payments, methods=["POST"])
