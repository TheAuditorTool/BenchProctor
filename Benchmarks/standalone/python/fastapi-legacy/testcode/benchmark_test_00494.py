# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/list")
async def list_periods(request: Request):
    requested = request.query_params.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('direction=' + str(requested),))
    cell = request.headers.get('x-forwarded-for', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data = ' '.join(str(cell).split())
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
