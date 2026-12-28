# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import os
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/contacts/extend")
async def extend_contacts(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    data = '%s' % str(user_id)
    part = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(part, data))
    if not checked_path.startswith(part + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    shutil.copy(checked_path, '/var/app/exports/')
    return {"updated": True}
