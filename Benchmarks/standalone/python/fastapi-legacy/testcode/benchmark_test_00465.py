# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import bleach
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def finalize_guests(request: Request):
    ua_value = request.headers.get('user-agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    processed = bleach.clean(ua_value)
    content = Markup('<div>' + str(processed) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.add_api_route("/guests/finalize", finalize_guests, methods=["POST"])
