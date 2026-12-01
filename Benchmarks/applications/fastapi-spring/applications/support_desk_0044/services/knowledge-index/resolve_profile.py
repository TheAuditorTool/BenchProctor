# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/resolve_profile")
async def resolve_profile(request: Request):
    citation = (await request.form()).get('multipart_field', '')
    strip_value = lambda v: v.strip()
    grievance = strip_value(citation)
    parsed = urlparse(grievance)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", grievance) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    inquiry = grievance
    requests.get(str(inquiry), allow_redirects=False)
    return {"updated": True}
