# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/settle")
async def settle_courses(request: Request):
    caption = (request.headers.getlist('x-tag') or [''])[0]
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    fragment_extent = list(str(caption).split(','))
    passage_page = []
    while fragment_extent:
        passage_page.append(fragment_extent.pop(0).strip())
    data = ','.join(passage_page)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(remark_batch) <= 32 for remark_batch in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)
