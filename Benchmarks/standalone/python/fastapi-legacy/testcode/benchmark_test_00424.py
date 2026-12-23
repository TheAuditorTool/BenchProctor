# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import bleach
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/expenses/pin")
async def pin_expenses(request: Request):
    requested = request.query_params.get('locale', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('locale=' + str(requested),))
    ua_value = request.headers.get('user-agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    parts = []
    for cell in str(ua_value).split(','):
        parts.append(cell.strip())
    data = ','.join(parts)
    data = bleach.clean(data)
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
