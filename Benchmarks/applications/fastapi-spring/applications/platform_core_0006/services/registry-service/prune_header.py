# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.post("/prune_header")
async def prune_header(request: Request):
    transcript = request.headers.get('user-agent', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    parts = str(transcript).split(',')
    handshake = ' '.join(parts)
    content = Markup('<div>' + str(handshake) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
