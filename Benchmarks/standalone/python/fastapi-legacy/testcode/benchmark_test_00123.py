# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import shutil
import os
from fastapi.responses import JSONResponse
import jsonschema


async def reserve_clinics(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    data = '{}'.format(user_id)
    listing = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(listing, data))
    if not checked_path.startswith(listing + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    shutil.copy(checked_path, '/var/app/exports/')
    return {"updated": True}
