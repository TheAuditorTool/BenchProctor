# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import functools
import re
from pydantic import create_model


router = APIRouter()


@router.post("/orders/submit")
async def submit_orders(request: Request):
    requested = request.query_params.get('feedback_url', 'https://api.prod.internal/feedback')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    request.session['feedback_url'] = requested
    caption = request.headers.get('referer', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    subject_sheet = functools.partial(''.join, [str(caption)])
    data = subject_sheet()
    raise HTTPException(status_code=303, headers={'Location': str(data)})
