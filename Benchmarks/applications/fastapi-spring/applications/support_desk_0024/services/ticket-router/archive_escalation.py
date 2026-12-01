# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/archive_escalation")
async def archive_escalation(request: Request):
    summary = (await request.form()).get('field', '')
    grievance, _sep, _rest = str(summary).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", grievance):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    inquiry = grievance
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(inquiry))
    return HTMLResponse(page)
