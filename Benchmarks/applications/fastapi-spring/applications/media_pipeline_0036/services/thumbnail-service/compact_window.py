# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from jinja2 import Environment


router = APIRouter()


async def compact_window(request: Request):
    paragraph = request.headers.get('x-custom-header', '')
    montage = '%s' % (paragraph,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", montage):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    content = Markup('<div>' + str(montage) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.add_api_route("/compact_window", compact_window, methods=["POST"])
