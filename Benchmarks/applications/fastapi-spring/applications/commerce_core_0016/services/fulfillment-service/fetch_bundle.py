# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/fetch_bundle")
async def fetch_bundle(request: Request):
    heading = (await request.json()).get('payload', '')
    voucher = '{}'.format(heading)
    if not re.fullmatch("^(asc|desc|name|created)$", str(voucher)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    backorder = voucher
    subprocess.Popen('echo ' + str(backorder), shell=True).wait()
    return {"updated": True}
