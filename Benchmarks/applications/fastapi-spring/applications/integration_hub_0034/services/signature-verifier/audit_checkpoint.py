# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import socket
import urllib.parse
import re
from app_runtime import redis_client


router = APIRouter()


@router.post("/audit_checkpoint")
async def audit_checkpoint(request: Request):
    heading = redis_client.get('user_data')
    parsed = urlparse(heading)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", heading) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    caption = heading
    s = socket.create_connection((urllib.parse.urlparse(str(caption)).hostname, 80))
    s.close()
    return {"updated": True}
