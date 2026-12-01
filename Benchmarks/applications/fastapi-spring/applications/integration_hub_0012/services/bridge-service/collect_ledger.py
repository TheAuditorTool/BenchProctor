# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/collect_ledger")
async def collect_ledger(request: Request):
    subtitle = (await request.body()).decode('utf-8')
    strip_value = lambda v: v.strip()
    handshake = strip_value(subtitle)
    memo = html.escape(handshake)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(memo))
    return HTMLResponse(page)
