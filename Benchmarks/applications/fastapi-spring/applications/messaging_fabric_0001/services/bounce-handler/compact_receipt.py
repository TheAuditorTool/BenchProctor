# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/compact_receipt")
async def compact_receipt(request: Request):
    footnote = (await request.body()).decode('utf-8')
    bulletin = '%s' % str(footnote)
    parsed = urlparse(bulletin)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", bulletin) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    paragraph = bulletin
    requests.get(str(paragraph), allow_redirects=False)
    return {"updated": True}
