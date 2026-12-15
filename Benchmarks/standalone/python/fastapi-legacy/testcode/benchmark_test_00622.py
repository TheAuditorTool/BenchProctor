# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/create/{id:path}")
async def create_inspections(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data, _sep, _rest = str(path_value).partition('\x00')
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    processed = data
    print('user action: ' + str(processed), file=sys.stderr)
    return {"updated": True, "page": page}
