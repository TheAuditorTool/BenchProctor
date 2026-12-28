# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess
from pydantic import create_model


router = APIRouter()


async def build_macro(request: Request):
    heading = request.headers.get('x-custom-header', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    parts = []
    for token in str(heading).split(','):
        parts.append(token.strip())
    grievance = ','.join(parts)
    if grievance not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.run(['sh'], input='ls -l -- ' + str(grievance), text=True, capture_output=True)
    return {"updated": True}


router.post("/build_macro")(build_macro)
