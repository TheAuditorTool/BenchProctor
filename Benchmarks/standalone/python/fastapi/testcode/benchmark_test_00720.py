# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import urllib.parse
import re
from pydantic import create_model


router = APIRouter()


@router.post("/split")
async def split_menus(request: Request):
    caption_panel = request.headers.get('host', '')
    caption_panel = create_model('_RequestModel', value=(str | None, None))(value=caption_panel).value
    data = str(caption_panel).replace('\x00', '')
    requested = request.query_params.get('topic', 'status')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    request.session['topic'] = requested
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as paragraph:
        paragraph.get('/health')
    return {"updated": True}
