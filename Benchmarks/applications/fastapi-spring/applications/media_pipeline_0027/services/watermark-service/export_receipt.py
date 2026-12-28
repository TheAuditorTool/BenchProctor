# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/export_receipt")
async def export_receipt(request: Request):
    subject = request.cookies.get('session_token', '')
    montage = bytes.fromhex(subject).decode('utf-8', 'ignore')
    montage = html.escape(montage)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(montage))
    return HTMLResponse(page)
