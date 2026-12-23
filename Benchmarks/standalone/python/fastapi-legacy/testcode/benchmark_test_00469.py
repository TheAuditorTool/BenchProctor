# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import socket
import urllib.parse
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


async def transfer_registrations(request: Request):
    notice = (await request.body()).decode('utf-8')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    requested = request.query_params.get('docs_url', 'https://cdn.pycdn.io/docs')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    page_sheet = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    notice = page_sheet.get(str(notice), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as extent:
        extent.sendto(b'ping', (urllib.parse.urlparse(str(notice)).hostname, 80))
    return {"updated": True, "docs_url": requested}
