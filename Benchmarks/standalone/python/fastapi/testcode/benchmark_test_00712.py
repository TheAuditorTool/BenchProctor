# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess


router = APIRouter()


@router.post("/reopen")
async def reopen_returns(request: Request):
    piece = request.headers.get('user-agent', '')
    data = piece if piece else 'default'
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return {"updated": True}
