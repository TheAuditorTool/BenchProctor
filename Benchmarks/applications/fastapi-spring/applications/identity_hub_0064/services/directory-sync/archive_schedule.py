# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/archive_schedule")
async def archive_schedule(request: Request):
    passage = request.cookies.get('session_token', '')
    persona = base64.b64decode(passage).decode('utf-8', 'ignore')
    content = Markup('<div>' + str(persona) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
