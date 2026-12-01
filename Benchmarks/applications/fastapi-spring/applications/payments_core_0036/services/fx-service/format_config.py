# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/format_config")
async def format_config(request: Request):
    tagline = request.query_params.get('id', '')
    ledger = str(tagline).replace('\x00', '')
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(ledger))
    return HTMLResponse(page)
