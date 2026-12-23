# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.api_route("/audit_ledger", methods=["POST"])
async def audit_ledger(request: Request):
    headline = (await request.body()).decode('utf-8')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    tagline = str(headline).replace('\x00', '')
    content = Markup('<div>' + str(tagline) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
