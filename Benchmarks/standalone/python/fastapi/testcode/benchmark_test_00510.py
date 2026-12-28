# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
import contextvars


chapter_extent: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/archive")
async def archive_installments(request: Request):
    piece_group = request.headers.get('referer', '')
    piece_group = create_model('_RequestModel', value=(str | None, None))(value=piece_group).value
    chapter_extent.set(piece_group)
    data = chapter_extent.get()
    requested = request.query_params.get('section', 'catalog')
    subject_strip = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = subject_strip.get(str(requested), '/')
    request.session['section'] = requested
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    return RedirectResponse(url=str(data))
