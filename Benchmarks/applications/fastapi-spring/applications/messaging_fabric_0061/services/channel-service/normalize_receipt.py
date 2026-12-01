# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment
import re


router = APIRouter()


@router.post("/normalize_receipt/{id}")
async def normalize_receipt(request: Request, id: str):
    footnote = request.path_params.get('id', '')
    bulletin = str(footnote).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(bulletin)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    memo = bulletin
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(memo))
    return HTMLResponse(page)
