# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import html
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.post("/publish_roster")
async def publish_roster(request: Request):
    note = request.headers.get('x-forwarded-host', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    byline = '{}'.format(note)
    byline = html.escape(byline)
    content = Markup('<div>' + str(byline) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
