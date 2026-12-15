# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/tasks/settle", methods=["POST"])
async def settle_tasks(request: Request):
    accept_value = request.headers.get('accept', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    strip_value = lambda v: v.strip()
    data = strip_value(accept_value)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    processed = data
    with open('output.csv', 'a') as fh:
        fh.write(str(processed) + ',data\n')
    return {"updated": True, "page": page}
