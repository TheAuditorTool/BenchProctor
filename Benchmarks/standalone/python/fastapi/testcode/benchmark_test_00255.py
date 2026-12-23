# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


async def schedule_projects(request: Request):
    remark = request.headers.get('referer', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    if remark:
        data = remark
    else:
        data = ''
    data = str(data).replace("<script", "")
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)
