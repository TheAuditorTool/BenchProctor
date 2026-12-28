# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/publish_snapshot")
async def publish_snapshot(request: Request):
    paragraph = request.query_params.get('id', '')
    remittance = '%s' % str(paragraph)
    remittance = html.escape(remittance)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(remittance))
    return HTMLResponse(page)
