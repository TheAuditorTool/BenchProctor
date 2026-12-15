# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import html
from fastapi.responses import HTMLResponse
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re


async def hold_fleets(request: Request):
    user_id = request.query_params.get('id', '')
    data = '%s' % str(user_id)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    target_url = data
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(target_url), quote=True) + '">'
    return HTMLResponse(page)
