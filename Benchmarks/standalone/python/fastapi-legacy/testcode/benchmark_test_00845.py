# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.post("/shifts/archive")
async def archive_shifts(request: Request):
    ua_value = request.headers.get('user-agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    data = str(ua_value).replace('\x00', '')
    fragment = lxml.html.fragment_fromstring(Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(data)), create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
