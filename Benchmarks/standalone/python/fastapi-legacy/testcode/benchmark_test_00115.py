# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/vendors/settle")
async def settle_vendors(request: Request):
    requested = request.query_params.get('tab', 'summary')
    notice = request.headers.get('x-custom-header', '')
    data = '%s' % str(notice)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp
