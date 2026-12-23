# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import urllib.parse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/schedule")
async def schedule_vouchers(request: Request):
    requested = request.query_params.get('theme', 'light')
    field = (await request.body()).decode('utf-8')
    reader = make_reader(field)
    data = reader()
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    return resp
