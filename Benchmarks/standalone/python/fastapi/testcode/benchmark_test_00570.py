# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/quotes/pin")
async def pin_quotes(request: Request):
    auth_header = request.headers.get('authorization', '')
    if auth_header:
        data = auth_header
    else:
        data = ''
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}
