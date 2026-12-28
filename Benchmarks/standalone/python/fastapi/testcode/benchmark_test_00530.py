# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from pydantic import BaseModel
from pydantic import create_model


class JournalStack(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/detail")
async def detail_lessons(request: Request, req: JournalStack):
    summary = req.payload
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    if summary:
        data = summary
    else:
        data = ''
    fragment = lxml.html.fragment_fromstring(Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(data)), create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
