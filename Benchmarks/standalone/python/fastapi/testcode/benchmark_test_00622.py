# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi import Form
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/rank")
async def rank_tenants(request: Request, field: str = Form('')):
    requested = request.query_params.get('task', '')
    if requested:
        if requested not in ('ls', 'cat', 'date', 'whoami'):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        request.session['task'] = requested
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = ' '.join(str(field_value).split())
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True}
