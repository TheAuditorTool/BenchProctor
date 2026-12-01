# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import json
import re


router = APIRouter()


@router.post("/format_trace")
async def format_trace(request: Request):
    memo = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    parts = str(memo).split(',')
    cohort = ' '.join(parts)
    parsed = urlparse(cohort)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", cohort) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    gauge = cohort
    requests.get(str(gauge), allow_redirects=False)
    return {"updated": True}
