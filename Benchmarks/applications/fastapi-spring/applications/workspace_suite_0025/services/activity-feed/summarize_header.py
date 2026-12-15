# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


async def summarize_header(request: Request):
    excerpt = request.headers.get('x-custom-header', '')
    summary = str(excerpt).replace('\x00', '')
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(summary))
    return HTMLResponse(page)


router.add_api_route("/summarize_header", summarize_header, methods=["POST"])
