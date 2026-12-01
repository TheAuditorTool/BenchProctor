# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/audit_header")
async def audit_header(request: Request):
    passage = (await request.form()).get('field', '')
    handshake, _sep, _rest = str(passage).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    caption = handshake
    subprocess.Popen('echo ' + str(caption), shell=True).wait()
    return {"updated": True}
