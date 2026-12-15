# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import socket
import urllib.parse
import re
from pydantic import create_model


router = APIRouter()


async def annotate_threshold(request: Request):
    summary = request.headers.get('authorization', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    restock = summary if summary else 'default'
    try:
        parsed = urlparse(restock)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", restock) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    backorder = restock
    s = socket.create_connection((urllib.parse.urlparse(str(backorder)).hostname, 80))
    s.close()
    return {"updated": True}


router.add_api_route("/annotate_threshold", annotate_threshold, methods=["POST"])
