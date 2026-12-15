# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess
import jsonschema


router = APIRouter()


@router.api_route("/archive_index", methods=["POST"])
async def archive_index(request: Request):
    snippet = (await request.body()).decode('utf-8')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    if snippet:
        inquiry = snippet
    else:
        inquiry = ''
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(inquiry), text=True, capture_output=True)
    return {"updated": True, "page": page}
