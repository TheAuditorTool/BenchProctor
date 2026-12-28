# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/load_canary", methods=["POST"])
async def load_canary(request: Request):
    note = request.headers.get('x-custom-header', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    summary = '%s' % (note,)
    try:
        jsonschema.validate(str(summary), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    os.system('echo ' + str(summary))
    return {"updated": True, "page": page}
