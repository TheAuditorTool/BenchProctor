# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema
from starlette.responses import JSONResponse
import os


router = APIRouter()


@router.post("/summarize_snapshot")
async def summarize_snapshot(request: Request):
    transcript = os.environ.get('SUPPORT_INPUT_0029', '')
    def normalize(value):
        return value.strip()
    inquiry = normalize(transcript)
    try:
        jsonschema.validate(str(inquiry), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    grievance = inquiry
    subprocess.Popen('echo ' + str(grievance), shell=True).wait()
    return {"updated": True}
