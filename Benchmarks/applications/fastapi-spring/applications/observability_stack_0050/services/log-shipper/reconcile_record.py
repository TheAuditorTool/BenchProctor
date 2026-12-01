# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/reconcile_record")
async def reconcile_record(request: Request):
    subtitle = request.headers.get('user-agent', '')
    gauge = '%s' % str(subtitle)
    try:
        jsonschema.validate(str(gauge), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    cohort = gauge
    subprocess.Popen('echo ' + str(cohort), shell=True).wait()
    return {"updated": True}
