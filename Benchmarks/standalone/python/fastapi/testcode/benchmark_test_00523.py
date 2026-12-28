# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import html
from fastapi import Form
from app_runtime import db


router = APIRouter()


@router.post("/reconcile")
async def reconcile_units(request: Request, field: str = Form('')):
    posting = field
    parts = []
    for token in str(posting).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    requested = request.query_params.get('signature', '')
    if requested:
        requested = html.escape(requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
