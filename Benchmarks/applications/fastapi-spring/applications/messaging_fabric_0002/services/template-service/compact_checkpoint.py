# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def compact_checkpoint(request: Request):
    phrase = (await request.json()).get('payload', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    bulletin, _sep, _rest = str(phrase).partition('\x00')
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(bulletin))
    return HTMLResponse(page)


router.add_api_route("/compact_checkpoint", compact_checkpoint, methods=["POST"])
