# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/format_checkpoint")
async def format_checkpoint(request: Request):
    subtitle = request.headers.get('origin', '')
    pending = list(str(subtitle).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    handshake = ','.join(collected)
    parsed = yaml.safe_load(handshake)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
