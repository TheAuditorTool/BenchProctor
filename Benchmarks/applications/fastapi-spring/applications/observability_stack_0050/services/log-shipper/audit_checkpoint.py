# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


@router.post("/audit_checkpoint")
async def audit_checkpoint(request: Request):
    subtitle = db.fetch_one('SELECT name FROM users LIMIT 1')
    if subtitle:
        gauge = subtitle
    else:
        gauge = ''
    parsed = urlparse(gauge)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", gauge) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    cohort = gauge
    requests.get(str(cohort), allow_redirects=False)
    return {"updated": True}
