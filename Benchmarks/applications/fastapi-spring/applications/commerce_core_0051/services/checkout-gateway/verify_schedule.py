# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/verify_schedule")
async def verify_schedule(request: Request):
    summary = (await request.json()).get('payload', '')
    voucher = '%s' % (summary,)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", voucher):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    backorder = voucher
    os.system('echo ' + str(backorder))
    return {"updated": True}
