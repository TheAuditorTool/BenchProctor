# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import bleach
from jinja2 import Environment
import base64


router = APIRouter()


@router.post("/annotate_manifest")
async def annotate_manifest(request: Request):
    preface = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    addendum = '%s' % str(preface)
    addendum = bleach.clean(addendum)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    content = Markup('<div>' + str(addendum) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
