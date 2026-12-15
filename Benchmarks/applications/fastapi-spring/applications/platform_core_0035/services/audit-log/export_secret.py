# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


async def export_secret(request: Request):
    subject = (await request.form()).get('field', '')
    persona, _sep, _rest = str(subject).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", persona):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    handshake = persona
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(handshake))
    return HTMLResponse(page)


router.post("/export_secret")(export_secret)
