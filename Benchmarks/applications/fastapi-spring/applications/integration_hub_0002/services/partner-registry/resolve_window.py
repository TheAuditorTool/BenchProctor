# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/resolve_window")
async def resolve_window(request: Request):
    phrase = (await request.form()).get('multipart_field', '')
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(phrase)
    handshake = collected
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    blurb = handshake
    requests.get(str(blurb), allow_redirects=False)
    return {"updated": True}
