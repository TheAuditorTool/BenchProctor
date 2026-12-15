# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import bleach
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


async def format_schedule(request: Request):
    phrase = request.cookies.get('session_token', '')
    parcel = ' '.join(str(phrase).split())
    consignment = bleach.clean(parcel)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    content = Markup('<div>' + str(consignment) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.post("/format_schedule")(format_schedule)
