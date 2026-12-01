# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import socket
import urllib.parse
import re


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/reconcile_allocation")
async def reconcile_allocation(request: Request):
    preface = request.cookies.get('session_token', '')
    form = FormData(payload=preface)
    backorder = form.payload
    parsed = urlparse(backorder)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", backorder) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    restock = backorder
    s = socket.create_connection((urllib.parse.urlparse(str(restock)).hostname, 80))
    s.close()
    return {"updated": True}
