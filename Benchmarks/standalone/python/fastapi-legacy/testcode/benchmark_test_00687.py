# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
import subprocess
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/hold")
async def hold_visits(request: Request):
    requested = request.query_params.get('reviewer', 'daemon')
    requested = subprocess.run(['groups', '--', requested], capture_output=True, check=False).returncode == 0
    quote = request.headers.get('x-custom-header', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    data = str(quote).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True, "reviewer": requested}
