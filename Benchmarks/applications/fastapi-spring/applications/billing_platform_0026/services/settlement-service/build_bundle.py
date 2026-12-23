# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/build_bundle")
async def build_bundle(request: Request):
    subtitle = request.headers.get('x-custom-header', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    remittance = subtitle if subtitle else 'default'
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", remittance):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.Popen('echo ' + str(remittance), shell=True).wait()
    return {"updated": True}
