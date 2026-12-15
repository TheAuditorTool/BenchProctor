# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/rank")
async def rank_rosters(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    data = '{}'.format(auth_header)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
