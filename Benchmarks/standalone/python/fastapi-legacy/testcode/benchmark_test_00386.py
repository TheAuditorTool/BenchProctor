# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from urllib.parse import urlparse
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import re


@dataclass
class FolioStrip:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/pickups/track", methods=["POST"])
async def track_pickups(request: Request):
    requested = request.query_params.get('topic', 'status')
    quote = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = quote.get(str(requested), '/')
    request.session['topic'] = requested
    content_leaf = request.headers.get('authorization', '')
    slot_piece = FolioStrip(payload=content_leaf)
    data = slot_piece.payload
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    return RedirectResponse(url=str(data))
