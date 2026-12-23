# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from jinja2 import Environment
from starlette.responses import HTMLResponse
import html


router = APIRouter()


async def detail_registrations(request: Request):
    requested = request.query_params.get('greeting', '')
    if requested:
        requested = html.escape(requested)
        request.session['greeting'] = requested
    slot_batch = request.cookies.get('session_token', '')
    data = str(slot_batch).replace('\x00', '')
    page = Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HTMLResponse(page)


router.add_api_route("/registrations/detail", detail_registrations, methods=["POST"])
