# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment
import re
from app_runtime import db


router = APIRouter()


@router.api_route("/validate_batch", methods=["POST"])
async def validate_batch(request: Request):
    summary = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    grievance = base64.b64decode(summary).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(grievance)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(grievance))
    return HTMLResponse(page)
