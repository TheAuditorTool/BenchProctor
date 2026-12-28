# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.post("/merge_caption")
async def merge_caption(request: Request):
    subject = request.cookies.get('session_token', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    parts = []
    for token in str(subject).split(','):
        parts.append(token.strip())
    montage = ','.join(parts)
    try:
        parsed = urlparse(montage)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", montage) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    requests.get(str(montage), allow_redirects=False)
    return {"updated": True}
