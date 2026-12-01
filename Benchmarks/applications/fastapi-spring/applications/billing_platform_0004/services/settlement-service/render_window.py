# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/render_window")
async def render_window(request: Request):
    citation = request.cookies.get('session_token', '')
    remittance = '%s' % str(citation)
    if remittance not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    arrears = remittance
    subprocess.Popen('echo ' + str(arrears), shell=True).wait()
    return {"updated": True}
