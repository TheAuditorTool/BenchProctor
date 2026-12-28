# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/partners/extend", methods=["POST"])
async def extend_partners(request: Request):
    requested = request.query_params.get('channel', 'stable')
    note = request.headers.get('host', '')
    data = str(note)[:1048576]
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
