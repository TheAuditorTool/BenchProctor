# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import bleach
from jinja2 import Environment
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def tally_partners(request: Request):
    entry = request.headers.get('user-agent', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    parts = []
    for token in str(entry).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    requested = request.query_params.get('greeting', '')
    if requested:
        requested = bleach.clean(requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('greeting=' + str(requested),))
    content = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.add_api_route("/partners/tally", tally_partners, methods=["POST"])
