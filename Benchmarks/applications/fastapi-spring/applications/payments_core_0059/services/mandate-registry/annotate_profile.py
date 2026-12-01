# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/annotate_profile")
async def annotate_profile(request: Request):
    summary = request.headers.get('user-agent', '')
    kind = 'json' if str(summary).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            remittance = str(summary).strip()
        case _:
            remittance = str(summary)
    parsed = urlparse(remittance)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", remittance) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    ledger = remittance
    requests.get(str(ledger), allow_redirects=False)
    return {"updated": True}
