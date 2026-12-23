# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import bleach
from jinja2 import Environment


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/normalize_bundle")
async def normalize_bundle(request: Request):
    paragraph = (await request.form()).get('field', '')
    reader = make_reader(paragraph)
    arrears = reader()
    arrears = bleach.clean(arrears)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    content = Markup('<div>' + str(arrears) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
