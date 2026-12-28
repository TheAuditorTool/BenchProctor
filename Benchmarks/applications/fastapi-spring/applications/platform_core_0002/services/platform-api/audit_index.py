# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


@router.api_route("/audit_index", methods=["POST"])
async def audit_index(request: Request):
    subject = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    kind = 'json' if str(subject).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            persona = str(subject).strip()
        case _:
            persona = str(subject)
    try:
        parsed = urlparse(persona)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", persona) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    requests.get(str(persona), allow_redirects=False)
    return {"updated": True}
