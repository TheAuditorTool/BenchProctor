# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/installments/duplicate")
async def duplicate_installments(request: Request):
    accept_value = request.headers.get('accept', '')
    data = accept_value if accept_value else 'default'
    parsed = json.JSONDecoder().decode(str(data))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
