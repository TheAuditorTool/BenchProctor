# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import bleach
from fastapi.responses import JSONResponse
from jinja2 import Environment
import re
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def cancel_reviews(request: Request):
    phrase = request.headers.get('user-agent', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    requested = request.query_params.get('greeting', '')
    if requested:
        requested = bleach.clean(requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('greeting=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    content = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.add_api_route("/reviews/cancel", cancel_reviews, methods=["POST"])
