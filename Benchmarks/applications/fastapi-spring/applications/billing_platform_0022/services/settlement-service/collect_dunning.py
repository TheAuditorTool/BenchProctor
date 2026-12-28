# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from jinja2 import Environment


router = APIRouter()


async def collect_dunning(request: Request):
    memo = request.cookies.get('session_token', '')
    strip_value = lambda v: v.strip()
    remittance = strip_value(memo)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", remittance):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    content = Markup('<div>' + str(remittance) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.post("/collect_dunning")(collect_dunning)
