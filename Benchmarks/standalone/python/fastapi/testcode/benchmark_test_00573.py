# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/reserve")
async def reserve_tickets(request: Request):
    element = (await request.form()).get('multipart_field', '')
    data = '{}'.format(element)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
