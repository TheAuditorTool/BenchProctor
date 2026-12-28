# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/trips/pin")
async def pin_trips(request: Request):
    requested = request.query_params.get('bio', '')
    if requested:
        requested = Environment(autoescape=True).from_string('<p>{{ value }}</p>').render(value=requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('bio=' + str(requested),))
    row = request.headers.get('x-forwarded-for', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    data, text_record, outline = str(row).partition('\x00')
    fragment = lxml.html.fragment_fromstring(Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(data)), create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
