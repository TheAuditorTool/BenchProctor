# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import json


router = APIRouter()


@router.post("/validate_window")
async def validate_window(request: Request):
    citation = request.headers.get('x-custom-header', '')
    parts = str(citation).split(',')
    backorder = ' '.join(parts)
    parsed = json.loads(backorder)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
