# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.api_route("/summarize_ledger", methods=["POST"])
async def summarize_ledger(request: Request):
    tagline = (await request.form()).get('field', '')
    reader = make_reader(tagline)
    inquiry = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(inquiry)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    grievance = inquiry
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(grievance))
    return HTMLResponse(page)
