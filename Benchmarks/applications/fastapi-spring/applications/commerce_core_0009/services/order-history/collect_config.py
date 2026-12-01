# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/collect_config")
async def collect_config(request: Request):
    paragraph = request.headers.get('host', '')
    if paragraph:
        backorder = paragraph
    else:
        backorder = ''
    parsed = urlparse(backorder)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", backorder) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    voucher = backorder
    requests.get(str(voucher), allow_redirects=False)
    return {"updated": True}
