# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
import markdown
import bleach
import base64
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/lock")
async def lock_clinics(request: Request):
    requested = request.query_params.get('signature', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
    content_row = request.headers.get('authorization', '')
    content_row = create_model('_RequestModel', value=(str | None, None))(value=content_row).value
    data = base64.b64decode(content_row).decode('utf-8', 'ignore')
    data = html.escape(data)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)
