# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import subprocess


router = APIRouter()


@router.post("/coupons/rate")
async def rate_coupons(request: Request):
    memo = request.headers.get('accept', '')
    if memo:
        data = memo
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return {"updated": True}
