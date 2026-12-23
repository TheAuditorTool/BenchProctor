# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import markdown
import bleach
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def reconcile_threshold(request: Request):
    phrase = ((await request.form()).getlist('tags') or [''])[0]
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    if phrase:
        montage = phrase
    else:
        montage = ''
    montage = bleach.clean(markdown.markdown(montage))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(montage))
    return HTMLResponse(page)


router.add_api_route("/reconcile_threshold", reconcile_threshold, methods=["POST"])
