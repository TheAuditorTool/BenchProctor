# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/fetch_record")
async def fetch_record(request: Request):
    transcript = request.query_params.get('id', '')
    backorder = ' '.join(str(transcript).split())
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(backorder))
    return HTMLResponse(page)
