# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import bleach
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def list_returns(request: Request, id: str):
    requested = request.query_params.get('bio', '')
    if requested:
        requested = bleach.clean(requested)
        request.session['bio'] = requested
    content = id
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    if content:
        data = content
    else:
        data = ''
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)


router.add_api_route("/returns/list/{id:path}", list_returns, methods=["POST"])
