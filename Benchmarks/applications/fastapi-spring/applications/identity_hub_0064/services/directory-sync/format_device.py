# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import bleach
from starlette.responses import HTMLResponse


router = APIRouter()


@router.post("/format_device")
async def format_device(request: Request):
    passage = request.headers.get('x-custom-header', '')
    persona = str(passage).replace('\x00', '')
    excerpt = bleach.clean(persona)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    fragment = lxml.html.fragment_fromstring('<div>' + str(excerpt) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
