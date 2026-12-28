# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import subprocess
from pydantic import create_model


router = APIRouter()


@router.post("/close")
async def close_leads(request: Request):
    summary = request.headers.get('x-custom-header', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    data, heading_leaf, text = str(summary).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return {"updated": True}
