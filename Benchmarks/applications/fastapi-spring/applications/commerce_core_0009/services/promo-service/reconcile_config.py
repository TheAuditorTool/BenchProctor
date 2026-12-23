# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
from jinja2 import Environment
import re
from pydantic import create_model


router = APIRouter()


@router.post("/reconcile_config")
async def reconcile_config(request: Request):
    paragraph = (await request.body()).decode('utf-8')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    backorder = str(paragraph).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(backorder)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    content = Markup('<div>' + str(backorder) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
