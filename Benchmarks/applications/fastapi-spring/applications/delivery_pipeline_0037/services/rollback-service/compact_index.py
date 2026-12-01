# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import subprocess
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/compact_index")
async def compact_index(request: Request):
    synopsis = request.headers.get('authorization', '')
    summary = base64.b64decode(synopsis).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", summary):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    headline = summary
    subprocess.Popen('echo ' + str(headline), shell=True).wait()
    return {"updated": True}
