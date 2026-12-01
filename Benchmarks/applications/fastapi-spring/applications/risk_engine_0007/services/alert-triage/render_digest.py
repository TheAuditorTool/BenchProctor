# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import json


router = APIRouter()


@router.post("/render_digest")
async def render_digest(request: Request):
    headline = request.headers.get('user-agent', '')
    try:
        verdict = json.loads(headline).get('value', headline)
    except (json.JSONDecodeError, AttributeError):
        verdict = headline
    parsed = json.loads(verdict)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
