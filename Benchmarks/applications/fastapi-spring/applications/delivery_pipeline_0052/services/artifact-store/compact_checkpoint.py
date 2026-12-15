# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import re
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


async def compact_checkpoint(request: Request):
    synopsis = request.cookies.get('session_token', '')
    citation = base64.b64decode(synopsis).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", citation):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    preface = citation
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(preface))
    return HTMLResponse(page)


router.post("/compact_checkpoint")(compact_checkpoint)
