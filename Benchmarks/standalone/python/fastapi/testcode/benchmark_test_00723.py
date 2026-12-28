# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import bleach
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/submit")
async def submit_projects(request: Request):
    part = request.headers.get('accept', '')
    parts = []
    for token in str(part).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    data = bleach.clean(data)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)
