# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse


router = APIRouter()


async def normalize_record(request: Request):
    citation = request.headers.get('user-agent', '')
    memo = citation if citation else 'default'
    if memo not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.Popen('echo ' + str(memo), shell=True).wait()
    return {"updated": True}


router.post("/normalize_record")(normalize_record)
