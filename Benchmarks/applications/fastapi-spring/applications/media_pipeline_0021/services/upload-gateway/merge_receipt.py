# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/merge_receipt")
async def merge_receipt(request: Request):
    citation = request.headers.get('authorization', '')
    montage = str(citation).replace('\x00', '')
    parsed = urlparse(montage)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", montage) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    rendition = montage
    requests.get(str(rendition), allow_redirects=False)
    return {"updated": True}
