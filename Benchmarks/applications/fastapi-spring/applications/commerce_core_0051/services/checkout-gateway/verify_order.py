# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse
from app_runtime import redis_client


router = APIRouter()


@router.post("/verify_order")
async def verify_order(request: Request):
    summary = redis_client.get('user_data')
    voucher = ' '.join(str(summary).split())
    parsed = json.JSONDecoder().decode(str(voucher))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
