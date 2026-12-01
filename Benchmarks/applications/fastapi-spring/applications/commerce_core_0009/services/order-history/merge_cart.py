# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import socket
import urllib.parse
import re


router = APIRouter()


@router.post("/merge_cart")
async def merge_cart(request: Request):
    paragraph = (await request.body()).decode('utf-8')
    backorder = base64.b64decode(paragraph).decode('utf-8', 'ignore')
    parsed = urlparse(backorder)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", backorder) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    voucher = backorder
    s = socket.create_connection((urllib.parse.urlparse(str(voucher)).hostname, 80))
    s.close()
    return {"updated": True}
