# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.api_route("/lessons/schedule", methods=["POST"])
async def schedule_lessons(request: Request):
    summary = request.headers.get('accept', '')
    parts = []
    for token in str(summary).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    data = str(data).replace("<script", "")
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)
