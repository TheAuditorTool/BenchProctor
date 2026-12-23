# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model
from app_runtime import db


async def reassign_branches(request: Request):
    topic = ((await request.form()).getlist('tags') or [''])[0]
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    if topic:
        data = topic
    else:
        data = ''
    requested = request.query_params.get('greeting', '')
    if requested:
        requested = Environment(autoescape=True).from_string('<p>{{ value }}</p>').render(value=requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('greeting=' + str(requested),))
    page = io.StringIO()
    page.writelines(['<main>', Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(data)), '</main>'])
    return HTMLResponse(page.getvalue())
