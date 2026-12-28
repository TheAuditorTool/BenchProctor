# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/compact_schedule")
async def compact_schedule(request: Request):
    snippet = os.environ.get('ORDERS_INPUT_0008', '')
    voucher = ' '.join(str(snippet).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(voucher)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(voucher))
    return {"updated": True}
