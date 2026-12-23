# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import markdown
import bleach
import base64
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/carriers/hold", methods=["POST"])
async def hold_carriers(request: Request):
    requested = request.query_params.get('signature', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
    draft = request.headers.get('authorization', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    data = base64.b64decode(draft).decode('utf-8', 'ignore')
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)
