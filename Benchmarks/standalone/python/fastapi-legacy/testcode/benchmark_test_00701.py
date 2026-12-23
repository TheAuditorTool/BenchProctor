# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import markdown
import bleach
from jinja2 import Environment
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/split")
async def split_clinics(request: Request):
    ua_value = request.headers.get('user-agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    requested = request.query_params.get('signature', '')
    if requested:
        requested = bleach.clean(requested)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('signature=' + str(requested),))
    ua_value = bleach.clean(markdown.markdown(ua_value))
    content = Markup('<div>' + str(ua_value) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
