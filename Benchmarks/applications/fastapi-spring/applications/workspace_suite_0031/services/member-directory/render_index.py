# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
from jinja2 import Environment
from starlette.responses import HTMLResponse


router = APIRouter()


async def render_index(request: Request):
    caption = request.cookies.get('session_token', '')
    synopsis = unquote(caption)
    page = Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(synopsis))
    return HTMLResponse(page)


router.post("/render_index")(render_index)
