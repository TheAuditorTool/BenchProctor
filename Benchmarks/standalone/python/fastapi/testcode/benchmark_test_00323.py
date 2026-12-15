# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/reserve")
async def reserve_grants(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    data = '%s' % (tag_header,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    content = Markup('<div>' + str(processed) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
