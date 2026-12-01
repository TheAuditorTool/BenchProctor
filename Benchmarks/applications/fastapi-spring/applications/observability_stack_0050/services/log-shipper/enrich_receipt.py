# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import json


router = APIRouter()


@router.post("/enrich_receipt")
async def enrich_receipt(request: Request):
    subtitle = request.headers.get('referer', '')
    parsed = json.loads(subtitle)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
