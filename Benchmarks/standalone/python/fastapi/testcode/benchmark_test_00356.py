# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


async def extend_kits(request: Request):
    panel = request.headers.get('x-forwarded-for', '')
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    parts = []
    for token in str(panel).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.add_api_route("/kits/extend", extend_kits, methods=["POST"])
