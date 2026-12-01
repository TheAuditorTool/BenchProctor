# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import json


router = APIRouter()


@router.post("/resolve_receipt")
async def resolve_receipt(request: Request):
    citation = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    strip_value = lambda v: v.strip()
    remittance = strip_value(citation)
    parsed = json.loads(remittance)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
