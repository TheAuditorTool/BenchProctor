# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/export_partner")
async def export_partner(request: Request):
    subtitle = request.query_params.get('id', '')
    if subtitle:
        handshake = subtitle
    else:
        handshake = ''
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(handshake))
    return HTMLResponse(page)
