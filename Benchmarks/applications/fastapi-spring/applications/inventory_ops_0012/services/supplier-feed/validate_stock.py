# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import html
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/validate_stock")
async def validate_stock(request: Request):
    phrase = request.cookies.get('session_token', '')
    def normalize(value):
        return value.strip()
    backorder = normalize(phrase)
    restock = html.escape(backorder)
    content = Markup('<div>' + str(restock) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
