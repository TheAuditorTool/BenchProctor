# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import socket
import urllib.parse
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/render_report")
async def render_report(request: Request):
    preface = request.headers.get('x-forwarded-for', '')
    reader = make_reader(preface)
    handshake = reader()
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    paragraph = handshake
    s = socket.create_connection((urllib.parse.urlparse(str(paragraph)).hostname, 80))
    s.close()
    return {"updated": True}
