# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/collect_report")
async def collect_report(request: Request):
    subtitle = request.query_params.get('id', '')
    addendum = bytes.fromhex(subtitle).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", addendum):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    dossier = addendum
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(dossier))
    return HTMLResponse(page)
