# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/collect_ledger")
async def collect_ledger(request: Request):
    blurb = request.query_params.get('id', '')
    def normalize(value):
        return value.strip()
    consignment = normalize(blurb)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(consignment))
    return HTMLResponse(page)
