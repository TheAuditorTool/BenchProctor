# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/verify_summary")
async def verify_summary(request: Request):
    subtitle = request.headers.get('x-forwarded-for', '')
    strip_value = lambda v: v.strip()
    handshake = strip_value(subtitle)
    parsed = yaml.safe_load(handshake)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
