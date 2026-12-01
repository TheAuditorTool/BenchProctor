# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/normalize_comment")
async def normalize_comment(request: Request):
    synopsis = (await request.body()).decode('utf-8')
    parts = []
    for token in str(synopsis).split(','):
        parts.append(token.strip())
    transcript = ','.join(parts)
    parsed = urlparse(transcript)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", transcript) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    footnote = transcript
    requests.get(str(footnote), allow_redirects=False)
    return {"updated": True}
