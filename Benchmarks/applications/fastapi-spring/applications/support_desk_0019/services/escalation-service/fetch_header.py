# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment
import json
import bleach
import markdown
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.api_route("/fetch_header", methods=["POST"])
async def fetch_header(request: Request):
    note = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    reader = make_reader(note)
    grievance = reader()
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    content = Markup('<div>' + str(grievance) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
