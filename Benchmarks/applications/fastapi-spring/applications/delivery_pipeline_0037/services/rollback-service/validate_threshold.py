# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/validate_threshold")
async def validate_threshold(request: Request):
    synopsis = request.headers.get('authorization', '')
    pending = list(str(synopsis).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    summary = ','.join(collected)
    parsed = urlparse(summary)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", summary) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    headline = summary
    requests.get(str(headline), allow_redirects=False)
    return {"updated": True}
