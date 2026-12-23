# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import html
from app_runtime import db


router = APIRouter()


@router.post("/cancel")
async def cancel_patients(request: Request):
    content = request.cookies.get('session_token', '')
    requested = request.query_params.get('signature', '')
    if requested:
        requested = html.escape(requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
    fragment = lxml.html.fragment_fromstring('<div>' + str(content) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
