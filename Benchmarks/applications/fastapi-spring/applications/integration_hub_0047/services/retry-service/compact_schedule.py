# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment
import re


router = APIRouter()


@router.post("/compact_schedule")
async def compact_schedule(request: Request):
    subtitle = request.query_params.get('id', '')
    handshake = ' '.join(str(subtitle).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    notice = handshake
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(notice))
    return HTMLResponse(page)
