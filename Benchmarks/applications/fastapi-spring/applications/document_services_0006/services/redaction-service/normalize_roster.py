# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/normalize_roster")
async def normalize_roster(request: Request):
    memo = request.headers.get('user-agent', '')
    try:
        addendum = json.loads(memo).get('value', memo)
    except (json.JSONDecodeError, AttributeError):
        addendum = memo
    parsed = json.JSONDecoder().decode(str(addendum))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
