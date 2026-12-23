# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/campaigns/reserve")
async def reserve_campaigns(request: Request):
    page = request.headers.get('accept', '')
    if page:
        data = page
    else:
        data = ''
    content = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
