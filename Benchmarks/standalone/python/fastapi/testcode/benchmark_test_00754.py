# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from jinja2 import Environment
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/benefits/tally", methods=["POST"])
async def tally_benefits(request: Request):
    remark = request.headers.get('x-forwarded-host', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    extend_sheet = lambda strip_stack: strip_stack.strip()
    data = extend_sheet(remark)
    page = Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HTMLResponse(page)
