# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse
import subprocess


router = APIRouter()


@router.post("/annotate_roster")
async def annotate_roster(request: Request):
    passage = request.headers.get('user-agent', '')
    if passage:
        persona = passage
    else:
        persona = ''
    try:
        jsonschema.validate(str(persona), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.check_output('ls -l -- ' + str(persona), shell=True)
    return {"updated": True, "page": page}
