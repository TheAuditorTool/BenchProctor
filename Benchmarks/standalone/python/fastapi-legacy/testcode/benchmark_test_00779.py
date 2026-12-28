# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import urllib.parse
import re
from pydantic import create_model


router = APIRouter()


@router.post("/review")
async def review_reviews(request: Request):
    requested = request.query_params.get('docs_url', '')
    if requested:
        try:
            parsed = urlparse(requested)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JSONResponse({'error': 'invalid url'}, status_code=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JSONResponse({'error': 'forbidden host'}, status_code=403)
    text = request.headers.get('host', '')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    if text:
        data = text
    else:
        data = ''
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return {"updated": True, "docs_url": requested}
