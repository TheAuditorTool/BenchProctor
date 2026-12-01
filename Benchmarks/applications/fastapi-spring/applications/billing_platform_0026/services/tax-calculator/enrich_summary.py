# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/enrich_summary")
async def enrich_summary(request: Request):
    subtitle = request.headers.get('authorization', '')
    parts = str(subtitle).split(',')
    remittance = ' '.join(parts)
    try:
        jsonschema.validate(str(remittance), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    arrears = remittance
    subprocess.Popen('echo ' + str(arrears), shell=True).wait()
    return {"updated": True}
