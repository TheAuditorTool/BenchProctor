# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/resolve_receipt")
async def resolve_receipt(request: Request):
    remark = request.headers.get('user-agent', '')
    strip_value = lambda v: v.strip()
    voucher = strip_value(remark)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", voucher):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    backorder = voucher
    os.unlink('/var/app/data/' + str(backorder))
    return {"updated": True}
