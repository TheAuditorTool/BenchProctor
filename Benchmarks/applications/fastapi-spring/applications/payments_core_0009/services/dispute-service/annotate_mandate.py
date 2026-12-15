# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re


router = APIRouter()


async def annotate_mandate(request: Request):
    headline = request.headers.get('origin', '')
    ledger = ','.join(map(str.strip, str(headline).split(',')))
    try:
        parsed = urlparse(ledger)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", ledger) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    remittance = ledger
    with httpx.Client(base_url=str(remittance), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}


router.add_api_route("/annotate_mandate", annotate_mandate, methods=["POST"])
