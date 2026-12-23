# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import jsonschema
from pydantic import create_model


router = APIRouter()


@router.post("/enrich_ledger/{id:path}")
async def enrich_ledger(request: Request, id: str):
    note = request.path_params.get('id', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    byline = '%s' % str(note)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(byline))
    return {"updated": True, "page": page}
