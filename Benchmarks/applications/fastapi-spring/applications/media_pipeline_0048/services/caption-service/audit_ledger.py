# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
from types import SimpleNamespace
import re


router = APIRouter()


@router.post("/audit_ledger")
async def audit_ledger(request: Request):
    subject = request.cookies.get('session_token', '')
    ns = SimpleNamespace(payload=subject)
    rendition = getattr(ns, 'payload')
    parsed = urlparse(rendition)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", rendition) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    montage = rendition
    requests.get(str(montage), allow_redirects=False)
    return {"updated": True}
