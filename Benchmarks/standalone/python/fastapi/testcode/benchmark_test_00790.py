# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model


router = APIRouter()


@router.api_route("/projects/pin/{id:path}", methods=["POST"])
async def pin_projects(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    page = request.query_params.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%\\-]+$")))(value=str(path_value))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    processed = path_value
    print('user action: ' + str(processed), file=sys.stderr)
    return {"updated": True, "page": page}
