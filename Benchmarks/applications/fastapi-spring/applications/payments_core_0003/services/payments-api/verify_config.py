# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess


router = APIRouter()


@router.post("/verify_config")
async def verify_config(request: Request):
    notice = request.headers.get('accept', '')
    remittance = notice if notice else 'default'
    if remittance not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.run(['sh'], input='ls -l -- ' + str(remittance), text=True, capture_output=True)
    return {"updated": True}
