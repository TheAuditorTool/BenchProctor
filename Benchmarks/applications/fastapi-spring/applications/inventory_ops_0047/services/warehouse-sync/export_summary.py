# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment
import re
import base64


router = APIRouter()


async def export_summary(request: Request):
    blurb = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    if not re.fullmatch("^(asc|desc|name|created)$", str(blurb)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    backorder = blurb
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(backorder))
    return HTMLResponse(page)


router.post("/export_summary")(export_summary)
