# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def collect_threshold(request: Request):
    remark = request.headers.get('authorization', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    headline = '%s' % (remark,)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(headline))
    return HTMLResponse(page)


router.add_api_route("/collect_threshold", collect_threshold, methods=["POST"])
