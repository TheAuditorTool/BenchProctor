# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/load_summary")
async def load_summary(request: Request):
    passage = request.headers.get('x-custom-header', '')
    parcel = passage if passage else 'default'
    consignment = html.escape(parcel)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(consignment))
    return HTMLResponse(page)
