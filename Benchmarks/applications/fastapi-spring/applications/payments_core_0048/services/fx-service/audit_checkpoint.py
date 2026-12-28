# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re


router = APIRouter()


async def audit_checkpoint(request: Request, id: str):
    tagline = request.path_params.get('id', '')
    disbursement = '{}'.format(tagline)
    try:
        parsed = urlparse(disbursement)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", disbursement) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    httpx.request('GET', str(disbursement), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/audit_checkpoint/{id:path}")(audit_checkpoint)
