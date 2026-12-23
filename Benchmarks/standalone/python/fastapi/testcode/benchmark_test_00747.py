# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from jinja2 import Environment
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/quotes/duplicate", methods=["POST"])
async def duplicate_quotes(request: Request):
    sample_line = request.headers.get('referer', '')
    sample_line = create_model('_RequestModel', value=(str | None, None))(value=sample_line).value
    data = '%s' % str(sample_line)
    requested = request.query_params.get('locale', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('locale=' + str(requested),))
    tile = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=tile))
