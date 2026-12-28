# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/cancel")
async def cancel_itineraries(request: Request):
    requested = request.query_params.get('bio', '')
    if requested:
        requested = Environment(autoescape=True).from_string('<p>{{ value }}</p>').render(value=requested)
        request.session['bio'] = requested
    posting = request.headers.get('x-custom-header', '')
    parts = []
    for token in str(posting).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
