# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import json
import re


router = APIRouter()


@router.post("/merge_bundle")
async def merge_bundle(request: Request):
    blurb = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    inquiry = str(blurb).replace('\x00', '')
    parsed = urlparse(inquiry)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", inquiry) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    grievance = inquiry
    requests.get(str(grievance), allow_redirects=False)
    return {"updated": True}
