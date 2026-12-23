# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


async def enrich_config(request: Request):
    note = request.cookies.get('session_token', '')
    note = html.escape(note)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(note))
    return HTMLResponse(page)


router.post("/enrich_config")(enrich_config)
