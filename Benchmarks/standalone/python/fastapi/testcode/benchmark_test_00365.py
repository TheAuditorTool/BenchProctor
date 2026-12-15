# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import html
from jinja2 import Environment


router = APIRouter()


async def rate_parcels(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    if tag_header:
        data = tag_header
    else:
        data = ''
    processed = html.escape(data)
    content = Markup('<div>' + str(processed) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.add_api_route("/parcels/rate", rate_parcels, methods=["POST"])
