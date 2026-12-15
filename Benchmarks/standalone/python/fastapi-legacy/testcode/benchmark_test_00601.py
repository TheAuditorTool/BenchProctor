# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment
import json
from pydantic import create_model


router = APIRouter()


@router.post("/reschedule")
async def reschedule_proposals(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data, _sep, _rest = str(nested_value).partition('\x00')
    content = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
