# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/categories/finalize")
async def finalize_categories(request: Request):
    requested = request.query_params.get('greeting', '')
    if requested:
        requested = Environment(autoescape=True).from_string('<p>{{ value }}</p>').render(value=requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('greeting=' + str(requested),))
    strip = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    parts = str(strip).split(',')
    data = ' '.join(parts)
    return HTMLResponse('<div>' + str(data) + '</div>')
