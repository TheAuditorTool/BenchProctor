# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


async def unlock_articles(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    parts = []
    for token in str(forwarded_ip).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    content = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
