# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
import json
from pydantic import create_model


router = APIRouter()


@router.post("/rosters/duplicate")
async def duplicate_rosters(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = str(nested_value).replace('\x00', '')
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)
