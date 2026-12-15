# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
import bleach


router = APIRouter()


@router.api_route("/facilities/split", methods=["POST"])
async def split_facilities(request: Request):
    accept_value = request.headers.get('accept', '')
    data, _sep, _rest = str(accept_value).partition('\x00')
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)
