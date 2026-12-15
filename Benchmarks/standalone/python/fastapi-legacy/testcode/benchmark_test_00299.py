# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import subprocess
from pydantic import create_model


router = APIRouter()


@router.post("/plan")
async def plan_devices(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(forwarded_host)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = forwarded_host
    subprocess.run(['sh'], input='ls -l -- ' + str(processed), text=True, capture_output=True)
    return {"updated": True}
