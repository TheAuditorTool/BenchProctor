# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def annotate_consent(request: Request):
    notice = (await request.json()).get('payload', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    persona = ' '.join(str(notice).split())
    content = Markup('<div>' + str(persona) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.post("/annotate_consent")(annotate_consent)
