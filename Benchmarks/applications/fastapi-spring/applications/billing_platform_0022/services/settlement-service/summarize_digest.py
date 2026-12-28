# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment
import bleach
import markdown


router = APIRouter()


async def summarize_digest(request: Request):
    memo = request.cookies.get('session_token', '')
    strip_value = lambda v: v.strip()
    remittance = strip_value(memo)
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    content = Markup('<div>' + str(remittance) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.post("/summarize_digest")(summarize_digest)
