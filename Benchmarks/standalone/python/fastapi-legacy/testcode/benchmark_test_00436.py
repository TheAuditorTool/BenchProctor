# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.post("/stores/detail/{id:path}")
async def detail_stores(request: Request, id: str):
    page = id
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    def combine_extent(clause_group):
        return clause_group.strip()
    data = combine_extent(page)
    fragment = lxml.html.fragment_fromstring(Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(data)), create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
