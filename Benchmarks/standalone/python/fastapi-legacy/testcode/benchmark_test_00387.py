# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/allocations/archive")
async def archive_allocations(request: Request):
    cell = request.headers.get('accept', '')
    if cell:
        data = cell
    else:
        data = ''
    content = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
