# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def build_profile(request: Request):
    passage = request.headers.get('x-custom-header', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    if passage:
        handshake = passage
    else:
        handshake = ''
    try:
        parsed = urlparse(handshake)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", handshake) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    caption = handshake
    requests.head(str(caption), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/build_profile", build_profile, methods=["POST"])
