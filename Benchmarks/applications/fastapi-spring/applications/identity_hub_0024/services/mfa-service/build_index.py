# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import bleach
from jinja2 import Environment


router = APIRouter()


@router.api_route("/build_index", methods=["POST"])
async def build_index(request: Request):
    passage = (request.headers.getlist('x-tag') or [''])[0]
    persona = passage if passage else 'default'
    persona = bleach.clean(persona)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    content = Markup('<div>' + str(persona) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
