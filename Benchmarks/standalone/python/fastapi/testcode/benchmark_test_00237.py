# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import base64
import jsonschema
from pydantic import create_model


router = APIRouter()


@router.post("/quotes/confirm")
async def confirm_quotes(request: Request):
    basic_user = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    data, _sep, _rest = str(basic_user).partition('\x00')
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return {"updated": True, "page": page}
