# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.post("/settle")
async def settle_trainings(request: Request):
    card = (await request.body()).decode('utf-8')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    card = html.escape(card)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(card))
    return HTMLResponse(page)
