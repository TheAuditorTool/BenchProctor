# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import socket
import urllib.parse
import re


router = APIRouter()


@router.post("/reconcile_threshold")
async def reconcile_threshold(request: Request):
    tagline = request.headers.get('host', '')
    strip_value = lambda v: v.strip()
    memo = strip_value(tagline)
    parsed = urlparse(memo)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", memo) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    note = memo
    s = socket.create_connection((urllib.parse.urlparse(str(note)).hostname, 80))
    s.close()
    return {"updated": True}
