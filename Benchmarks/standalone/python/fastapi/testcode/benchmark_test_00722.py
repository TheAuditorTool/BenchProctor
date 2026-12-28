# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/prescriptions/close", methods=["POST"])
async def close_prescriptions(request: Request):
    chunk = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = f'{chunk!s}'
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
