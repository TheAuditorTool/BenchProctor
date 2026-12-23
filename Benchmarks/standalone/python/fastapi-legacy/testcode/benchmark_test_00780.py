# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/devices/rank")
async def rank_devices(request: Request):
    requested = request.query_params.get('greeting', '')
    if requested:
        requested = html.escape(requested)
        request.session['greeting'] = requested
    card = request.cookies.get('session_token', '')
    data = str(card).replace('\x00', '')
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)
