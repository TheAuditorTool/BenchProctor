# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import functools
import re


router = APIRouter()


@router.api_route("/rotate_rule/{id:path}", methods=["POST"])
async def rotate_rule(request: Request, id: str):
    remark = request.path_params.get('id', '')
    assemble = functools.partial(''.join, [str(remark)])
    grievance = assemble()
    try:
        parsed = urlparse(grievance)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", grievance) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    requests.head(str(grievance), allow_redirects=False, timeout=5)
    return {"updated": True}
