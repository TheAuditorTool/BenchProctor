# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import html
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.api_route("/collect_checkpoint", methods=["POST"])
async def collect_checkpoint(request: Request):
    note = (await request.body()).decode('utf-8')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    grievance = '%s' % (note,)
    inquiry = html.escape(grievance)
    content = Markup('<div>' + str(inquiry) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
