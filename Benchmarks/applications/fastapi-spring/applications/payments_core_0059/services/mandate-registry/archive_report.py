# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/archive_report")
async def archive_report(request: Request):
    summary = request.headers.get('x-custom-header', '')
    remittance = bytes.fromhex(summary).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    ledger = remittance
    subprocess.Popen('echo ' + str(ledger), shell=True).wait()
    return {"updated": True}
