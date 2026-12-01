# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/render_order")
async def render_order(request: Request):
    transcript = request.headers.get('origin', '')
    voucher = '%s' % str(transcript)
    parsed = yaml.safe_load(voucher)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
