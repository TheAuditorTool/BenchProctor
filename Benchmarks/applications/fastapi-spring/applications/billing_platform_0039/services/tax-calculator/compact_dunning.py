# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


def ensure_str(value):
    return str(value)

router = APIRouter()


@router.post("/compact_dunning")
async def compact_dunning(request: Request):
    paragraph = (await request.body()).decode('utf-8')
    arrears = ensure_str(paragraph)
    parsed = urlparse(arrears)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", arrears) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    remittance = arrears
    requests.get(str(remittance), allow_redirects=False)
    return {"updated": True}
