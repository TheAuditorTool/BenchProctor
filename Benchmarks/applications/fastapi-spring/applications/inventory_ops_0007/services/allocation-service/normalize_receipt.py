# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import requests
import re


router = APIRouter()


@router.api_route("/normalize_receipt", methods=["POST"])
async def normalize_receipt(request: Request):
    notice = requests.get('https://api.partner.example.com/v1/profile').text
    parts = str(notice).split(',')
    backorder = ' '.join(parts)
    try:
        parsed = urlparse(backorder)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", backorder) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    restock = backorder
    with httpx.Client(base_url=str(restock), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}
