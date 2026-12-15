# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def load_record(request: Request):
    footnote = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    montage = '{}'.format(footnote)
    rendition = html.escape(montage)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(rendition))
    return HTMLResponse(page)


router.add_api_route("/load_record", load_record, methods=["POST"])
