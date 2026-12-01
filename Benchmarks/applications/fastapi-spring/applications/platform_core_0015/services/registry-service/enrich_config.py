# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/enrich_config")
async def enrich_config(request: Request):
    note = request.cookies.get('session_token', '')
    kind = 'json' if str(note).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            handshake = str(note).strip()
        case _:
            handshake = str(note)
    requests.get(str(handshake), allow_redirects=False)
    return {"updated": True}
