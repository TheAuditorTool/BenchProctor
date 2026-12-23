# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import markdown
import bleach
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def rotate_profile(request: Request):
    excerpt = request.headers.get('authorization', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    strip_value = lambda v: v.strip()
    consignment = strip_value(excerpt)
    consignment = bleach.clean(markdown.markdown(consignment))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    content = Markup('<div>' + str(consignment) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.add_api_route("/rotate_profile", rotate_profile, methods=["POST"])
