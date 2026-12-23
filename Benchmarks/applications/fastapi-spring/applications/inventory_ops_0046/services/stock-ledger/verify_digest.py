# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def verify_digest(request: Request):
    snippet = request.headers.get('x-custom-header', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    if snippet:
        restock = snippet
    else:
        restock = ''
    try:
        parsed = urlparse(restock)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", restock) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    requests.get(str(restock), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/verify_digest", verify_digest, methods=["POST"])
