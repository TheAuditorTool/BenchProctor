# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/enrich_threshold")
async def enrich_threshold(request: Request):
    tagline = request.headers.get('authorization', '')
    parts = []
    for token in str(tagline).split(','):
        parts.append(token.strip())
    ledger = ','.join(parts)
    parsed = yaml.safe_load(ledger)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
