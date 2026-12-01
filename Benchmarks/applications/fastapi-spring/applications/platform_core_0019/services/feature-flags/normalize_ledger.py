# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import socket
import urllib.parse
import re


router = APIRouter()


@router.post("/normalize_ledger")
async def normalize_ledger(request: Request):
    passage = (await request.body()).decode('utf-8')
    persona = passage.decode('utf-8', 'ignore') if isinstance(passage, bytes) else passage
    parsed = urlparse(persona)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", persona) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    handshake = persona
    s = socket.create_connection((urllib.parse.urlparse(str(handshake)).hostname, 80))
    s.close()
    return {"updated": True}
