# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
from jinja2 import Environment
import re


router = APIRouter()


@router.post("/normalize_manifest")
async def normalize_manifest(request: Request):
    remark = request.headers.get('x-custom-header', '')
    if remark:
        remittance = remark
    else:
        remittance = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    content = Markup('<div>' + str(remittance) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
