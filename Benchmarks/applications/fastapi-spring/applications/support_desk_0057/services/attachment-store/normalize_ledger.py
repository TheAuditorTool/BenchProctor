# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import html
from jinja2 import Environment


router = APIRouter()


@router.post("/normalize_ledger")
async def normalize_ledger(request: Request):
    note = request.headers.get('x-custom-header', '')
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    grievance = ','.join(parts)
    grievance = html.escape(grievance)
    content = Markup('<div>' + str(grievance) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
