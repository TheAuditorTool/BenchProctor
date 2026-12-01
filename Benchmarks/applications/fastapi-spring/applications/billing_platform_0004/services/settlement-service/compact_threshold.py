# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/compact_threshold")
async def compact_threshold(request: Request):
    citation = request.headers.get('host', '')
    form = FormData(payload=citation)
    remittance = form.payload
    parsed = urlparse(remittance)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", remittance) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    arrears = remittance
    requests.get(str(arrears), allow_redirects=False)
    return {"updated": True}
