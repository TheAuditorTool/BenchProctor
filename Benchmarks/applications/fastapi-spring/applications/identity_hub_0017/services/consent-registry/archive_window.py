# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
import re


router = APIRouter()


async def archive_window(request: Request):
    notice = request.query_params.get('id', '')
    persona = bytes.fromhex(notice).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subject = persona
    fragment = lxml.html.fragment_fromstring('<div>' + str(subject) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.post("/archive_window")(archive_window)
