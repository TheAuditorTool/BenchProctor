# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/summarize_partner")
async def summarize_partner(request: Request):
    heading = (await request.form()).get('field', '')
    parts = str(heading).split(',')
    handshake = ' '.join(parts)
    parsed = json.JSONDecoder().decode(str(handshake))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
