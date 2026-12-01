# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import json
import re


router = APIRouter()


@router.post("/build_connector")
async def build_connector(request: Request):
    subtitle = request.headers.get('authorization', '')
    try:
        handshake = json.loads(subtitle).get('value', subtitle)
    except (json.JSONDecodeError, AttributeError):
        handshake = subtitle
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    notice = handshake
    requests.get(str(notice), allow_redirects=False)
    return {"updated": True}
