# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
from types import SimpleNamespace
import re
from app_runtime import db


router = APIRouter()


@router.post("/archive_threshold")
async def archive_threshold(request: Request):
    headline = db.fetch_one('SELECT text FROM comments LIMIT 1')
    ns = SimpleNamespace(payload=headline)
    verdict = getattr(ns, 'payload')
    parsed = urlparse(verdict)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", verdict) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    grievance = verdict
    requests.get(str(grievance), allow_redirects=False)
    return {"updated": True}
