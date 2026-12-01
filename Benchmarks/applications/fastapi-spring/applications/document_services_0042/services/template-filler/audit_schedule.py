# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/audit_schedule/{id}")
async def audit_schedule(request: Request, id: str):
    subtitle = request.path_params.get('id', '')
    parsed = urlparse(subtitle)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", subtitle) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    dossier = subtitle
    requests.get(str(dossier), allow_redirects=False)
    return {"updated": True}
