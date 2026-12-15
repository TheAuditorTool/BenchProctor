# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.api_route("/render_stock", methods=["POST"])
async def render_stock(request: Request):
    notice = request.headers.get('x-forwarded-host', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    backorder = '%s' % (notice,)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(backorder))
    return HTMLResponse(page)
