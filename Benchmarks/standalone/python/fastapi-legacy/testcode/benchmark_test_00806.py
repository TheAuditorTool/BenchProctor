# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/workorders/extend", methods=["POST"])
async def extend_workorders(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    data = auth_header if auth_header else 'default'
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    processed = data
    request.session['data'] = str(processed)
    return {"updated": True, "page": page}
