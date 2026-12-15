# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/archive_receipt", methods=["POST"])
async def archive_receipt(request: Request):
    tagline = request.headers.get('accept', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    parts = []
    for token in str(tagline).split(','):
        parts.append(token.strip())
    inquiry = ','.join(parts)
    try:
        parsed = urlparse(inquiry)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", inquiry) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    grievance = inquiry
    requests.head(str(grievance), allow_redirects=False, timeout=5)
    return {"updated": True}
