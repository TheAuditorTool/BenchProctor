# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import json
import socket
import urllib.parse
import re


router = APIRouter()


@router.post("/enrich_digest")
async def enrich_digest(request: Request):
    subtitle = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    parsed = urlparse(subtitle)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", subtitle) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    transcript = subtitle
    s = socket.create_connection((urllib.parse.urlparse(str(transcript)).hostname, 80))
    s.close()
    return {"updated": True}
