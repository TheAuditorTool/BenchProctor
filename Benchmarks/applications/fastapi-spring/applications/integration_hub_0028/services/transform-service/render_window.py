# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/render_window")
async def render_window(request: Request):
    memo = requests.get('https://api.partner.example.com/v1/profile').text
    handshake = '{}'.format(memo)
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    footnote = handshake
    requests.get(str(footnote), allow_redirects=False)
    return {"updated": True}
