# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def archive_manifest(request: Request):
    footnote = request.headers.get('accept', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    kind = 'json' if str(footnote).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            summary = str(footnote).strip()
        case _:
            summary = str(footnote)
    try:
        parsed = urlparse(summary)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", summary) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    with httpx.Client(base_url=str(summary), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}


router.post("/archive_manifest")(archive_manifest)
