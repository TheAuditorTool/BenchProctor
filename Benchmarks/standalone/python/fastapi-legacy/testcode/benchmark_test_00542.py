# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import bleach
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment
import re
from pydantic import create_model


router = APIRouter()


@router.post("/plan/{id:path}")
async def plan_coupons(request: Request, id: str):
    requested = request.query_params.get('bio', '')
    if requested:
        requested = bleach.clean(requested)
        request.session['bio'] = requested
    topic = id
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    if topic:
        data = topic
    else:
        data = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)
