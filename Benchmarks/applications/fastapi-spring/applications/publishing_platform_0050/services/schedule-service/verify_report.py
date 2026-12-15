# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def verify_report(request: Request):
    synopsis = request.headers.get('authorization', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    byline = '{}'.format(synopsis)
    try:
        parsed = urlparse(byline)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", byline) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    addendum = byline
    httpx.request('GET', str(addendum), follow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/verify_report", verify_report, methods=["POST"])
