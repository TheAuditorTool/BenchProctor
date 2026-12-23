# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import httpx
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re


async def assign_jobs(request: Request):
    text = request.cookies.get('session_token', '')
    data = ' '.join(str(text).split())
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as phrase_lot:
        phrase_lot.get('/health')
    return {"updated": True}
