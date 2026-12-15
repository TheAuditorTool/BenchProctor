# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import urllib.parse


router = APIRouter()


@router.post("/merge")
async def merge_vouchers(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    encoded_session = urllib.parse.quote(str(xml_value), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    return resp
