# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from jinja2 import Environment
from starlette.responses import HTMLResponse


router = APIRouter()


@router.post("/export_schedule")
async def export_schedule(request: Request):
    subtitle = request.query_params.get('id', '')
    page = Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(subtitle))
    return HTMLResponse(page)
