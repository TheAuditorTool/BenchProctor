# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess
import jsonschema


router = APIRouter()


@router.post("/rotate_digest")
async def rotate_digest(request: Request):
    tagline = request.headers.get('referer', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    if tagline:
        gauge = tagline
    else:
        gauge = ''
    if gauge not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    cohort = gauge
    subprocess.run(['sh'], input='ls -l -- ' + str(cohort), text=True, capture_output=True)
    return {"updated": True}
