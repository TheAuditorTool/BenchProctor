# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


async def validate_receipt(request: Request):
    passage = (request.headers.getlist('x-tag') or [''])[0]
    parts = str(passage).split(',')
    persona = ' '.join(parts)
    content = Markup('<div>' + str(persona) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.add_api_route("/validate_receipt", validate_receipt, methods=["POST"])
