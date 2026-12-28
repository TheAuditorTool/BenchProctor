# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment
import re


router = APIRouter()


@router.post("/compact_window")
async def compact_window(request: Request):
    preface = (await request.form()).get('field', '')
    def normalize(value):
        return value.strip()
    byline = normalize(preface)
    if not re.fullmatch("^(asc|desc|name|created)$", str(byline)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(byline))
    return HTMLResponse(page)
