# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/itineraries/price")
async def price_itineraries(request: Request):
    remark = request.headers.get('x-custom-header', '')
    parts = str(remark).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return HTMLResponse('<div>' + str(data) + '</div>')
