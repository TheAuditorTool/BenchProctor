# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/show")
async def show_forecasts(request: Request):
    extent = request.cookies.get('session_token', '')
    parts = []
    for token in str(extent).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
