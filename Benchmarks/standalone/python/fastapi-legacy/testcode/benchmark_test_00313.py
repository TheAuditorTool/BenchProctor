# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import socket
import urllib.parse
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


async def reschedule_shifts(request: Request):
    extent = (request.headers.getlist('x-tag') or [''])[0]
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data = [passage_card for passage_card in [extent, None] if passage_card is not None][0]
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sentence:
        sentence.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return {"updated": True}
