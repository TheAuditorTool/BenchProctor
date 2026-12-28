# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model


router = APIRouter()


@router.post("/merge")
async def merge_returns(request: Request):
    extent_batch = (request.headers.getlist('x-tag') or [''])[0]
    extent_batch = create_model('_RequestModel', value=(str | None, None))(value=extent_batch).value
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%]+$")))(value=str(extent_batch))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    return Response(content='name,status\r\n' + str(extent_batch) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
