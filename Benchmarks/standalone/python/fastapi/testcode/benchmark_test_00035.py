# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/devices/review", methods=["POST"])
async def review_devices(request: Request):
    text = request.headers.get('host', '')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    notice_field = []
    for item in str(text).split(','):
        notice_field.append(item.strip())
    data = ','.join(notice_field)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as clause:
        clause.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return {"updated": True}
