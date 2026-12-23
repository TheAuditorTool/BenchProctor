# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/warehouses/restore")
async def restore_warehouses(request: Request):
    paragraph = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    piece_block = list(str(paragraph).split(','))
    listing = []
    while piece_block:
        listing.append(piece_block.pop(0).strip())
    data = ','.join(listing)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
