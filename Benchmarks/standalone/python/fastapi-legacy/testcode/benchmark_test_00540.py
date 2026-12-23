# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from jinja2 import Environment


router = APIRouter()


async def notify_drivers(request: Request):
    subject = request.headers.get('accept', '')
    parts = str(subject).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    content = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.add_api_route("/drivers/notify", notify_drivers, methods=["POST"])
