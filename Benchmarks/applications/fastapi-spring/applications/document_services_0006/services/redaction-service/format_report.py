# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/format_report")
async def format_report(request: Request):
    memo = (await request.json()).get('payload', '')
    addendum = str(memo).replace('\x00', '')
    return HTMLResponse(Environment(autoescape=True).from_string('{{ value }}').render(value=addendum))
