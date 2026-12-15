# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from starlette.responses import HTMLResponse


router = APIRouter()


@router.api_route("/validate_batch", methods=["POST"])
async def validate_batch(request: Request):
    subtitle = request.query_params.get('id', '')
    parts = []
    for token in str(subtitle).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    content = Markup(Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(handshake)))
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
