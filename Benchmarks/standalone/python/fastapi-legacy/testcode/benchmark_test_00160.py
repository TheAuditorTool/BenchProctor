# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import urllib.parse


router = APIRouter()


@router.api_route("/tenants/reconcile", methods=["POST"])
async def reconcile_tenants(request: Request):
    requested = request.query_params.get('view', 'default')
    xml_value = (await request.body()).decode('utf-8')
    subject = 'json' if str(xml_value).lstrip().startswith('{') else 'text'
    match subject:
        case 'json':
            data = str(xml_value).strip()
        case _:
            data = str(xml_value)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Secure-view', requested, secure=True, httponly=True, samesite='Strict')
    return resp
