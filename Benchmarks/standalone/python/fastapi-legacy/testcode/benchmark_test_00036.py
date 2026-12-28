# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
from jinja2 import Environment
import re


router = APIRouter()


@router.api_route("/tasks/show", methods=["POST"])
async def show_tasks(request: Request):
    outline = request.headers.get('accept', '')
    if outline:
        data = outline
    else:
        data = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    content = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
