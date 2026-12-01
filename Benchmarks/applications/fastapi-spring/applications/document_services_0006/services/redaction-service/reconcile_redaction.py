# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import socket
import urllib.parse
import re
from app_runtime import db


router = APIRouter()


@router.post("/reconcile_redaction")
async def reconcile_redaction(request: Request):
    memo = db.fetch_one('SELECT text FROM comments LIMIT 1')
    addendum = f'{memo!s}'
    parsed = urlparse(addendum)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", addendum) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    dossier = addendum
    s = socket.create_connection((urllib.parse.urlparse(str(dossier)).hostname, 80))
    s.close()
    return {"updated": True}
