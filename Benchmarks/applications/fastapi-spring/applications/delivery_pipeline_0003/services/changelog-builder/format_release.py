# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import markdown
import bleach
from starlette.responses import HTMLResponse
from jinja2 import Environment
import base64


router = APIRouter()


async def format_release(request: Request):
    caption = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    headline = '%s' % str(caption)
    headline = bleach.clean(markdown.markdown(headline))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(headline))
    return HTMLResponse(page)


router.post("/format_release")(format_release)
