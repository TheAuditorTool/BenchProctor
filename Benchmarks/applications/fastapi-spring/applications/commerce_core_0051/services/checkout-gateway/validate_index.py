# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import JSONResponse
from starlette.responses import PlainTextResponse


router = APIRouter()


@router.post("/validate_index")
async def validate_index(request: Request):
    summary = request.headers.get('host', '')
    voucher, _sep, _rest = str(summary).partition('\x00')
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, voucher))
    if not full_path.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    backorder = full_path
    with open(backorder, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
