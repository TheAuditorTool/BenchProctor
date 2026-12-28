# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/fleets/reconcile")
async def reconcile_fleets(request: Request):
    requested = request.query_params.get('bio', '')
    if requested:
        requested = Environment(autoescape=True).from_string('<p>{{ value }}</p>').render(value=requested)
        request.session['bio'] = requested
    entry = request.headers.get('x-custom-header', '')
    parts = []
    for token in str(entry).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    page = io.StringIO()
    page.writelines(['<main>', Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(data)), '</main>'])
    return HTMLResponse(page.getvalue())
