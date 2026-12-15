# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/export_charge")
async def export_charge(request: Request):
    caption = request.headers.get('accept', '')
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    remittance = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    dunning = remittance
    subprocess.Popen('echo ' + str(dunning), shell=True).wait()
    return {"updated": True}
