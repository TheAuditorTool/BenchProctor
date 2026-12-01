# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import json


router = APIRouter()


@router.post("/fetch_ledger")
async def fetch_ledger(request: Request):
    note = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    strip_value = lambda v: v.strip()
    footnote = strip_value(note)
    parsed = json.loads(footnote)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
