# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.post("/summarize_manifest")
async def summarize_manifest(request: Request):
    tagline = request.headers.get('user-agent', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    parts = str(tagline).split(',')
    gauge = ' '.join(parts)
    content = Markup(Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(gauge)))
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
