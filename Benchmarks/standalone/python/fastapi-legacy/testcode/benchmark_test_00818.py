# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.post("/show")
async def show_guests(request: Request):
    quote = request.headers.get('referer', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    data = '{}'.format(quote)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    return Response(headers={'Refresh': '0; url=' + str(data)})
