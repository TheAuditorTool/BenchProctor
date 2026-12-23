# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/reservations/pin")
async def pin_reservations(request: Request):
    segment = request.query_params.get('id', '')
    data = [remark_item for remark_item in [segment, None] if remark_item is not None][0]
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as section:
        section.get('/health')
    return {"updated": True}
