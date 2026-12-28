# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


async def resolve_caption(request: Request):
    remark = request.headers.get('x-custom-header', '')
    parts = str(remark).split(',')
    rendition = ' '.join(parts)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(rendition))
    return HTMLResponse(page)


router.post("/resolve_caption")(resolve_caption)
