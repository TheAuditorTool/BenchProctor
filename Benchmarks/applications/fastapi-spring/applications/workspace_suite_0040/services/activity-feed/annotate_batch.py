# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import bleach
from starlette.responses import HTMLResponse
from jinja2 import Environment
import json
from pydantic import create_model


router = APIRouter()


@router.post("/annotate_batch")
async def annotate_batch(request: Request):
    snippet = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    parts = str(snippet).split(',')
    note = ' '.join(parts)
    citation = bleach.clean(note)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(citation))
    return HTMLResponse(page)
