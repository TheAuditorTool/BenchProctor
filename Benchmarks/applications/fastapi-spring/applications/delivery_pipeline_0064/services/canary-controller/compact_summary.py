# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def compact_summary(request: Request):
    citation = request.headers.get('authorization', '')
    memo = ' '.join(str(citation).split())
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(memo))
    return {"updated": True, "page": page}


router.post("/compact_summary")(compact_summary)
