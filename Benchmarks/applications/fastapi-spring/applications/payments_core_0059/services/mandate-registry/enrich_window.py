# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/enrich_window")
async def enrich_window(request: Request):
    summary = (await request.body()).decode('utf-8')
    parts = str(summary).split(',')
    remittance = ' '.join(parts)
    parsed = json.loads(remittance)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
