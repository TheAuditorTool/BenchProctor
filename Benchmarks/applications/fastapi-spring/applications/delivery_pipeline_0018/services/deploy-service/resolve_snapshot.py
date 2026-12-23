# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse
import subprocess


router = APIRouter()


@router.api_route("/resolve_snapshot", methods=["POST"])
async def resolve_snapshot(request: Request):
    headline = request.query_params.get('id', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    strip_value = lambda v: v.strip()
    tagline = strip_value(headline)
    try:
        jsonschema.validate(str(tagline), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.check_output('ls -l -- ' + str(tagline), shell=True)
    return {"updated": True, "page": page}
