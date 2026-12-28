# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import HTMLResponse
from jinja2 import Environment


async def reschedule_packages(request: Request):
    title = request.headers.get('accept', '')
    data, slot_part, segment = str(title).partition('\x00')
    data = str(data).replace("<script", "")
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)
