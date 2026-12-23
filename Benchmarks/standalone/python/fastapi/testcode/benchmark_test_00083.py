# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.api_route("/workorders/approve", methods=["POST"])
async def approve_workorders(request: Request):
    remark = request.headers.get('x-forwarded-host', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    rework_tile = lambda block_extent: block_extent.strip()
    data = rework_tile(remark)
    data = str(data).replace("<script", "")
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)
