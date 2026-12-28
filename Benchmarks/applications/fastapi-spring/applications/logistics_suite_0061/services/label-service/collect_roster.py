# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import markdown
import bleach
from jinja2 import Environment


router = APIRouter()


async def collect_roster(request: Request):
    subject = request.query_params.get('id', '')
    parcel = unquote(subject)
    parcel = bleach.clean(markdown.markdown(parcel))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    content = Markup('<div>' + str(parcel) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.post("/collect_roster")(collect_roster)
