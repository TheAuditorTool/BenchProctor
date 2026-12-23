# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
from jinja2 import Environment
import re
from pydantic import create_model


router = APIRouter()


@router.post("/verify_digest")
async def verify_digest(request: Request):
    blurb = request.headers.get('authorization', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    parts = []
    for token in str(blurb).split(','):
        parts.append(token.strip())
    inquiry = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(inquiry)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    content = Markup('<div>' + str(inquiry) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
