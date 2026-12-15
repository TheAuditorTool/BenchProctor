# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment
import re


router = APIRouter()


async def validate_digest(request: Request):
    tagline = request.headers.get('accept', '')
    inquiry = ' '.join(str(tagline).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(inquiry)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    grievance = inquiry
    content = Markup('<div>' + str(grievance) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.post("/validate_digest")(validate_digest)
