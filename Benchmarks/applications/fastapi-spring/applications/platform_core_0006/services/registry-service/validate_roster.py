# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from jinja2 import Environment
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.post("/validate_roster")
async def validate_roster(request: Request):
    transcript = request.headers.get('user-agent', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    strip_value = lambda v: v.strip()
    handshake = strip_value(transcript)
    page = Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(handshake))
    return HTMLResponse(page)
