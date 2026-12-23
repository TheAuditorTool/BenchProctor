# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import markdown
import bleach
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def reconcile_batch(request: Request):
    transcript = (await request.body()).decode('utf-8')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    transcript = bleach.clean(markdown.markdown(transcript))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(transcript))
    return HTMLResponse(page)


router.post("/reconcile_batch")(reconcile_batch)
