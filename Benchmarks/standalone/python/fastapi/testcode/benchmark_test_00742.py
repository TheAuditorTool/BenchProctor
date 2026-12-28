# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.api_route("/transfers/suspend/{id:path}", methods=["POST"])
async def suspend_transfers(request: Request, id: str):
    phrase = id
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    if phrase:
        data = phrase
    else:
        data = ''
    data = str(data).replace("<script", "")
    content = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
