# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/publish_device")
async def publish_device(request: Request):
    passage = (request.headers.getlist('x-tag') or [''])[0]
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    fragment = lxml.html.fragment_fromstring(Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(persona)), create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
