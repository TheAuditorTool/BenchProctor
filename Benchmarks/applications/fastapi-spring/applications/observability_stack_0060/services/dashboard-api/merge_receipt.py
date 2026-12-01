# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import bleach
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/merge_receipt")
async def merge_receipt(request: Request):
    memo = request.headers.get('referer', '')
    cohort, _sep, _rest = str(memo).partition('\x00')
    gauge = bleach.clean(cohort)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(gauge))
    return HTMLResponse(page)
