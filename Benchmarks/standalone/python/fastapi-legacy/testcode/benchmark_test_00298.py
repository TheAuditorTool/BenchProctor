# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import html
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.api_route("/tenants/rate", methods=["POST"])
async def rate_tenants(request: Request):
    requested = request.query_params.get('greeting', '')
    if requested:
        requested = html.escape(requested)
        request.session['greeting'] = requested
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    if auth_header:
        data = auth_header
    else:
        data = ''
    content = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
