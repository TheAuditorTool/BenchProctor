# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema
from fastapi import Form
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model


router = APIRouter()


@router.post("/resume")
async def resume_segments(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(field_value)
    page = request.query_params.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9_.%]+$")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    processed = data
    subprocess.Popen('echo ' + str(processed), shell=True).wait()
    return {"updated": True, "page": page}
