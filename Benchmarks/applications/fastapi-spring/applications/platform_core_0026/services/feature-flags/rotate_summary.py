# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import html
from starlette.responses import HTMLResponse


router = APIRouter()


@router.api_route("/rotate_summary", methods=["POST"])
async def rotate_summary(request: Request):
    note = (request.headers.getlist('x-tag') or [''])[0]
    persona = note if note else 'default'
    handshake = html.escape(persona)
    fragment = lxml.html.fragment_fromstring('<div>' + str(handshake) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
