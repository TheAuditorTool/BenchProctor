# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/approve")
async def approve_installments(request: Request):
    content = ((await request.form()).getlist('tags') or [''])[0]
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    if content:
        data = content
    else:
        data = ''
    requested = request.query_params.get('greeting', '')
    if requested:
        requested = Environment(autoescape=True).from_string('<p>{{ value }}</p>').render(value=requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('greeting=' + str(requested),))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
