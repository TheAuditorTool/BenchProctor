# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import json


router = APIRouter()


@router.post("/verify_index")
async def verify_index(request: Request):
    heading = request.headers.get('user-agent', '')
    voucher, _sep, _rest = str(heading).partition('\x00')
    parsed = json.loads(voucher)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
