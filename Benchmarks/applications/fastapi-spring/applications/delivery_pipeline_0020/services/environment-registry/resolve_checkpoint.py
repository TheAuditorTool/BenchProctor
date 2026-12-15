# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import html
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def resolve_checkpoint(request: Request):
    summary = request.headers.get('referer', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    parts = []
    for token in str(summary).split(','):
        parts.append(token.strip())
    notice = ','.join(parts)
    wording = html.escape(notice)
    content = Markup('<div>' + str(wording) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.post("/resolve_checkpoint")(resolve_checkpoint)
