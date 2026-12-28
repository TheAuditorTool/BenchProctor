# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.api_route("/periods/prioritize", methods=["POST"])
async def prioritize_periods(request: Request):
    requested = request.query_params.get('feedback_url', 'https://api.prod.internal/feedback')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    origin_value = request.headers.get('origin', '')
    data = '%s' % str(origin_value)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as text:
        text.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return {"updated": True, "feedback_url": requested}
