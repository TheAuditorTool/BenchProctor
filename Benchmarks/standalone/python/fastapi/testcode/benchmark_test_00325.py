# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from jinja2 import Environment
from pydantic import create_model


async def duplicate_suppliers(request: Request, id: str):
    card = id
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    if card:
        data = card
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    content = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
