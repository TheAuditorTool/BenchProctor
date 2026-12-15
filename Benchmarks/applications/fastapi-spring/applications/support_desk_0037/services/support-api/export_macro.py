# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment
import bleach
from pydantic import create_model


router = APIRouter()


async def export_macro(request: Request):
    tagline = (await request.body()).decode('utf-8')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    inquiry = tagline if tagline else 'default'
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    content = Markup('<div>' + str(inquiry) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.post("/export_macro")(export_macro)
