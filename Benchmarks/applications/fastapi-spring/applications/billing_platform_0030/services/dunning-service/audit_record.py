# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema
from fastapi.responses import JSONResponse


router = APIRouter()


async def audit_record(request: Request):
    snippet = request.headers.get('authorization', '')
    parts = str(snippet).split(',')
    arrears = ' '.join(parts)
    try:
        jsonschema.validate(str(arrears), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.run('echo ' + str(arrears), shell=True)
    return {"updated": True, "page": page}


router.add_api_route("/audit_record", audit_record, methods=["POST"])
