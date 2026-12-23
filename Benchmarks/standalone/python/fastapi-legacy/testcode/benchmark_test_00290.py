# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/hold")
async def hold_pickups(request: Request):
    draft = request.headers.get('accept', '')
    parts = str(draft).split(',')
    data = ' '.join(parts)
    data = str(data).replace("<script", "")
    content = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
