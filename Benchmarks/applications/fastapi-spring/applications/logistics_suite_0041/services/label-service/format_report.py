# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/format_report/{id}")
async def format_report(request: Request, id: str):
    passage = request.path_params.get('id', '')
    def normalize(value):
        return value.strip()
    parcel = normalize(passage)
    try:
        jsonschema.validate(str(parcel), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    consignment = parcel
    subprocess.run('echo ' + str(consignment), shell=True)
    return {"updated": True}
