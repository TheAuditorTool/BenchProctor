# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
from jinja2 import Environment
import re
from pydantic import create_model


router = APIRouter()


@router.post("/resolve_article")
async def resolve_article(request: Request):
    tagline = (await request.json()).get('payload', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    parts = str(tagline).split(',')
    byline = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(byline)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    content = Markup('<div>' + str(byline) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
