# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/rotate_schedule")
async def rotate_schedule(request: Request):
    subtitle = request.headers.get('x-custom-header', '')
    persona = bytes.fromhex(subtitle).decode('utf-8', 'ignore')
    if persona not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    handshake = persona
    subprocess.run('echo ' + str(handshake), shell=True)
    return {"updated": True}
