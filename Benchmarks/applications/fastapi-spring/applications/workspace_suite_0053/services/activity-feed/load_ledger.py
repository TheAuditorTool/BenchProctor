# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/load_ledger")
async def load_ledger(request: Request):
    tagline = (await request.form()).get('field', '')
    parts = []
    for token in str(tagline).split(','):
        parts.append(token.strip())
    memo = ','.join(parts)
    parsed = json.JSONDecoder().decode(str(memo))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
