# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


async def format_bundle(request: Request):
    memo = request.cookies.get('session_token', '')
    strip_value = lambda v: v.strip()
    addendum = strip_value(memo)
    addendum = html.escape(addendum)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(addendum))
    return HTMLResponse(page)


router.add_api_route("/format_bundle", format_bundle, methods=["POST"])
