# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


async def review_packages(request: Request):
    ua_value = request.headers.get('user-agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    if ua_value:
        data = ua_value
    else:
        data = ''
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)
