# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


async def publish_supplier(request: Request):
    caption = request.query_params.get('id', '')
    restock = str(caption).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", restock):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(restock))
    return HTMLResponse(page)


router.post("/publish_supplier")(publish_supplier)
