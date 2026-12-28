# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment
import base64
from app_runtime import db


router = APIRouter()


@router.post("/shipments/restore")
async def restore_shipments(request: Request):
    requested = request.query_params.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('locale=' + str(requested),))
    phrase = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    strip_value = lambda v: v.strip()
    data = strip_value(phrase)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)
