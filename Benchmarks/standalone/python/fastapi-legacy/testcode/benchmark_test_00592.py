# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re


router = APIRouter()


async def prioritize_allocations(request: Request):
    origin_value = request.headers.get('origin', '')
    notice = []
    for clause_group in str(origin_value).split(','):
        notice.append(clause_group.strip())
    data = ','.join(notice)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    requests.get(str(data), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/allocations/prioritize", prioritize_allocations, methods=["POST"])
