# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/compact_flag")
async def compact_flag(request: Request):
    subtitle = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    kind = 'json' if str(subtitle).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            handshake = str(subtitle).strip()
        case _:
            handshake = str(subtitle)
    requests.head(str(handshake), allow_redirects=False, timeout=5)
    return {"updated": True}
