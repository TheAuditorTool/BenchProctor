# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/build_checkpoint")
async def build_checkpoint(request: Request):
    caption = request.headers.get('host', '')
    try:
        gauge = json.loads(caption).get('value', caption)
    except (json.JSONDecodeError, AttributeError):
        gauge = caption
    parsed = json.JSONDecoder().decode(str(gauge))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
