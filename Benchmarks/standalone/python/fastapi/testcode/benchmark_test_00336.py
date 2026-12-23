# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import markdown
import bleach
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.post("/terms/duplicate")
async def duplicate_terms(request: Request):
    requested = request.query_params.get('bio', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        request.session['bio'] = requested
    content = request.headers.get('user-agent', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    data = '%s' % (content,)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)
