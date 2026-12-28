# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


async def notify_returns(request: Request):
    content = request.headers.get('accept', '')
    data, card_batch, cell = str(content).partition('\x00')
    data = html.escape(data)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)


router.add_api_route("/returns/notify", notify_returns, methods=["POST"])
