# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import bleach
from pydantic import create_model


router = APIRouter()


async def render_document(request: Request):
    caption = request.headers.get('x-forwarded-host', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    synopsis = ','.join(parts)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    fragment = lxml.html.fragment_fromstring('<div>' + str(synopsis) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.post("/render_document")(render_document)
