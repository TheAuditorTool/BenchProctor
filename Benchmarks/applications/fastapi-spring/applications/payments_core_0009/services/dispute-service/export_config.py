# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def export_config(request: Request):
    headline = (await request.json()).get('payload', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    ledger, _sep, _rest = str(headline).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", ledger):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    remittance = ledger
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(remittance))
    return HTMLResponse(page)


router.add_api_route("/export_config", export_config, methods=["POST"])
