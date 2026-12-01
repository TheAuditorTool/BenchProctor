# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import socket
import urllib.parse
import re


router = APIRouter()


@router.post("/rotate_membership")
async def rotate_membership(request: Request):
    heading = getattr((await request.form()).get('upload'), 'filename', '')
    excerpt, _sep, _rest = str(heading).partition('\x00')
    parsed = urlparse(excerpt)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", excerpt) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    snippet = excerpt
    s = socket.create_connection((urllib.parse.urlparse(str(snippet)).hostname, 80))
    s.close()
    return {"updated": True}
