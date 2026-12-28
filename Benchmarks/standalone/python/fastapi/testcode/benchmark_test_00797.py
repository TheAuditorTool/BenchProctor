# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from fastapi.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


@router.post("/restore")
async def restore_payments(request: Request):
    card = request.headers.get('x-custom-header', '')
    strip_value = lambda v: v.strip()
    data = strip_value(card)
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('sort=' + str(requested),))
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
