# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import socket
import urllib.parse
import re
from pydantic import create_model


router = APIRouter()


@router.post("/notify")
async def notify_credits(request: Request):
    requested = request.query_params.get('callback', 'https://api.prod.internal/status')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    request.session['callback'] = requested
    text = request.headers.get('x-custom-header', '')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    data = '{}'.format(text)
    caption_row = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    caption_row.close()
    return {"updated": True}
