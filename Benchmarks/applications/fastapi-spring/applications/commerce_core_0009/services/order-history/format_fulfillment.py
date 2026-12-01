# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/format_fulfillment")
async def format_fulfillment(request: Request):
    paragraph = (await request.form()).get('field', '')
    parts = []
    for token in str(paragraph).split(','):
        parts.append(token.strip())
    backorder = ','.join(parts)
    parsed = json.JSONDecoder().decode(str(backorder))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
