# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.post("/rate")
async def rate_portfolios(request: Request):
    phrase = (await request.body()).decode('utf-8')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(phrase))
    return HTMLResponse(page)
