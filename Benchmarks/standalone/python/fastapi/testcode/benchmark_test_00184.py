# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def confirm_trips(request: Request):
    field = request.headers.get('host', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    phrase_lot = []
    for text in str(field).split(','):
        phrase_lot.append(text.strip())
    data = ','.join(phrase_lot)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as segment:
        segment.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return {"updated": True}


router.add_api_route("/trips/confirm", confirm_trips, methods=["POST"])
