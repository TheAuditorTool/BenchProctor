# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/reserve")
async def reserve_inspections(request: Request):
    sentence = request.headers.get('x-custom-header', '')
    parts = []
    for item_card in str(sentence).split(','):
        parts.append(item_card.strip())
    data = ','.join(parts)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
