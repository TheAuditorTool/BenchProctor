# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import socket
import urllib.parse
import re
from pydantic import create_model


async def archive_deliveries(request: Request):
    requested = request.query_params.get('section', 'catalog')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    fragment = request.headers.get('accept', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    data = '%s' % (fragment,)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    content_column = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    content_column.close()
    return {"updated": True, "section": requested}
