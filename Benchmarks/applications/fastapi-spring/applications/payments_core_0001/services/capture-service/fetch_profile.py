# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def fetch_profile(request: Request):
    phrase = (await request.json()).get('payload', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    strip_value = lambda v: v.strip()
    remittance = strip_value(phrase)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(remittance))
    return HTMLResponse(page)


router.add_api_route("/fetch_profile", fetch_profile, methods=["POST"])
