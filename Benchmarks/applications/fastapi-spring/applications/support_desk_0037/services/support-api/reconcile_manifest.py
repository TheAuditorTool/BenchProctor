# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse
import subprocess


router = APIRouter()


async def reconcile_manifest(request: Request):
    tagline = request.query_params.get('id', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    inquiry = '%s' % (tagline,)
    try:
        jsonschema.validate(str(inquiry), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    grievance = inquiry
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.check_output('ls -l -- ' + str(grievance), shell=True)
    return {"updated": True, "page": page}


router.post("/reconcile_manifest")(reconcile_manifest)
