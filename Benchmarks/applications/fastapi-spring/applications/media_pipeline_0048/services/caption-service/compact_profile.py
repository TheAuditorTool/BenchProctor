# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/compact_profile")
async def compact_profile(request: Request):
    subject = request.query_params.get('id', '')
    parts = str(subject).split(',')
    rendition = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", rendition):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    montage = rendition
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(montage))
    return HTMLResponse(page)
