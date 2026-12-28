# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment
import json
from pydantic import create_model


router = APIRouter()


@router.post("/allocations/extend")
async def extend_allocations(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = ' '.join(str(nested_value).split())
    content = Markup(Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(data)))
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
