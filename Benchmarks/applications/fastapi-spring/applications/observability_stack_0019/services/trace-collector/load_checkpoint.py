# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse
import subprocess
from pydantic import create_model


router = APIRouter()


async def load_checkpoint(request: Request, id: str):
    heading = request.path_params.get('id', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    cohort = str(heading).replace('\x00', '')
    try:
        jsonschema.validate(str(cohort), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(cohort), text=True, capture_output=True)
    return {"updated": True, "page": page}


router.post("/load_checkpoint/{id:path}")(load_checkpoint)
