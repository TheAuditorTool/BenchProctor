# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from jinja2 import Environment
from starlette.responses import HTMLResponse


router = APIRouter()


@router.post("/render_roster")
async def render_roster(request: Request):
    citation = request.query_params.get('id', '')
    grievance = ' '.join(str(citation).split())
    page = Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(grievance))
    return HTMLResponse(page)
