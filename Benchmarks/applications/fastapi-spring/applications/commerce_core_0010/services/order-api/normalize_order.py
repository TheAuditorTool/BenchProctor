# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment
import re


router = APIRouter()


@router.post("/normalize_order")
async def normalize_order(request: Request):
    transcript = (await request.form()).get('field', '')
    voucher = ' '.join(str(transcript).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(voucher)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    backorder = voucher
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(backorder))
    return HTMLResponse(page)
