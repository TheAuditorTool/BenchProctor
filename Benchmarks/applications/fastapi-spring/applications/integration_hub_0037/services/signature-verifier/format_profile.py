# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def format_profile(request: Request):
    heading = request.headers.get('user-agent', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    handshake = ' '.join(str(heading).split())
    page = io.StringIO()
    page.writelines(['<main>', Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(handshake)), '</main>'])
    return HTMLResponse(page.getvalue())


router.post("/format_profile")(format_profile)
