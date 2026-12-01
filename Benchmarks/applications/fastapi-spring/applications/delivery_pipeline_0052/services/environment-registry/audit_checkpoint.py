# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import json
import re


router = APIRouter()


@router.post("/audit_checkpoint")
async def audit_checkpoint(request: Request):
    synopsis = (await request.form()).get('multipart_field', '')
    try:
        citation = json.loads(synopsis).get('value', synopsis)
    except (json.JSONDecodeError, AttributeError):
        citation = synopsis
    parsed = urlparse(citation)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", citation) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    preface = citation
    requests.get(str(preface), allow_redirects=False)
    return {"updated": True}
