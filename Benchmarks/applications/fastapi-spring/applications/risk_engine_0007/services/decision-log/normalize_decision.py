# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.api_route("/normalize_decision", methods=["POST"])
async def normalize_decision(request: Request):
    headline = (await request.body()).decode('utf-8')
    verdict = [item for item in [headline, None] if item is not None][0]
    try:
        parsed = urlparse(verdict)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", verdict) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    requests.get(str(verdict), allow_redirects=False)
    return {"updated": True}
