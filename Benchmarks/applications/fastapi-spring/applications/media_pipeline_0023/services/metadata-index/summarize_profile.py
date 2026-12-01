# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/summarize_profile")
async def summarize_profile(request: Request):
    quotation = request.headers.get('x-custom-header', '')
    try:
        montage = json.loads(quotation).get('value', quotation)
    except (json.JSONDecodeError, AttributeError):
        montage = quotation
    parsed = json.JSONDecoder().decode(str(montage))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
