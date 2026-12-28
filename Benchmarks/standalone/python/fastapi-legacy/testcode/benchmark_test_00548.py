# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import html
from jinja2 import Environment
from pydantic import create_model


async def schedule_returns(request: Request):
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
    data = html.escape(data)
    content = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
