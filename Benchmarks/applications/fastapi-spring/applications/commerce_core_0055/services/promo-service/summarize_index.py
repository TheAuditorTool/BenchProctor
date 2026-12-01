# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/summarize_index")
async def summarize_index(request: Request):
    transcript = request.headers.get('x-custom-header', '')
    if transcript:
        backorder = transcript
    else:
        backorder = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", backorder):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    voucher = backorder
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(voucher))
    return HTMLResponse(page)
