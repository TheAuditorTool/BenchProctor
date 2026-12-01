# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from starlette.responses import JSONResponse
import os


router = APIRouter()


@router.post("/build_manifest")
async def build_manifest(request: Request):
    headline = os.environ.get('RISK_INPUT_0007', '')
    verdict, _sep, _rest = str(headline).partition('\x00')
    if verdict not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    grievance = verdict
    subprocess.Popen('echo ' + str(grievance), shell=True).wait()
    return {"updated": True}
