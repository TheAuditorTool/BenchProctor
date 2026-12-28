# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse
import subprocess
from pydantic import create_model


router = APIRouter()


@router.post("/format_roster")
async def format_roster(request: Request):
    notice = request.headers.get('x-forwarded-host', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    parts = []
    for token in str(notice).split(','):
        parts.append(token.strip())
    memo = ','.join(parts)
    try:
        jsonschema.validate(str(memo), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.check_output('ls -l -- ' + str(memo), shell=True)
    return {"updated": True, "page": page}
