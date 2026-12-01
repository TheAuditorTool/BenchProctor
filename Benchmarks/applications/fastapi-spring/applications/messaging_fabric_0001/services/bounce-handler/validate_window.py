# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import json
from app_runtime import redis_client


router = APIRouter()


@router.post("/validate_window")
async def validate_window(request: Request):
    footnote = redis_client.get('user_data')
    pending = list(str(footnote).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    bulletin = ','.join(collected)
    parsed = json.loads(bulletin)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
