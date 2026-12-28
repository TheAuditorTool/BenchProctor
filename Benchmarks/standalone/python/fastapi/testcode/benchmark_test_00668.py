# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import socket
import urllib.parse
import re
from pydantic import create_model


router = APIRouter()


async def tally_receipts(request: Request):
    sample = (request.headers.getlist('x-tag') or [''])[0]
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    restate_strip = lambda page_row: page_row.strip()
    data = restate_strip(sample)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    sentence = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    sentence.close()
    return {"updated": True}


router.add_api_route("/receipts/tally", tally_receipts, methods=["POST"])
