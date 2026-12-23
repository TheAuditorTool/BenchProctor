# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def render_reservation(request: Request):
    snippet = request.headers.get('referer', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    parts = []
    for token in str(snippet).split(','):
        parts.append(token.strip())
    backorder = ','.join(parts)
    content = Markup('<div>' + str(backorder) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.post("/render_reservation")(render_reservation)
