# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/collect_ledger")
async def collect_ledger(request: Request):
    citation = request.headers.get('referer', '')
    montage = str(citation).replace('\x00', '')
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(montage))
    return HTMLResponse(page)
