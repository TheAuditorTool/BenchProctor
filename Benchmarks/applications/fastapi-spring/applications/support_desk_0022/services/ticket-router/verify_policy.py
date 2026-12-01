# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import socket
import urllib.parse
import re


router = APIRouter()


@router.post("/verify_policy")
async def verify_policy(request: Request):
    snippet = request.headers.get('referer', '')
    grievance = '%s' % str(snippet)
    parsed = urlparse(grievance)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", grievance) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    inquiry = grievance
    s = socket.create_connection((urllib.parse.urlparse(str(inquiry)).hostname, 80))
    s.close()
    return {"updated": True}
