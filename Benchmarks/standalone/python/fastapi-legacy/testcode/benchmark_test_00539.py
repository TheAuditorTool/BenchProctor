# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model


router = APIRouter()


@router.post("/branches/transfer")
async def transfer_branches(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    parts = str(forwarded_host).split(',')
    data = ' '.join(parts)
    page = request.query_params.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True, "page": page}
