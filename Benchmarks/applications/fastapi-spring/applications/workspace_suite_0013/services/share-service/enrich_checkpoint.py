# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import jsonschema
from pydantic import create_model


router = APIRouter()


@router.post("/enrich_checkpoint")
async def enrich_checkpoint(request: Request):
    notice = request.headers.get('x-custom-header', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    parts = []
    for token in str(notice).split(','):
        parts.append(token.strip())
    memo = ','.join(parts)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(memo))
    return {"updated": True, "page": page}
