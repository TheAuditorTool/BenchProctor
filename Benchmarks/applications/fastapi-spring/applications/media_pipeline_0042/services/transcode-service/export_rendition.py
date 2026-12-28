# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse


router = APIRouter()


async def export_rendition(request: Request):
    remark = request.cookies.get('session_token', '')
    rendition, _sep, _rest = str(remark).partition('\x00')
    if rendition not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.run('echo ' + str(rendition), shell=True)
    return {"updated": True}


router.post("/export_rendition")(export_rendition)
