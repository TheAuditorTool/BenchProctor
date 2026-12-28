# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
import functools
import jsonschema


router = APIRouter()


@router.post("/patients/reopen")
async def reopen_patients(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    assemble = functools.partial(''.join, [str(user_id)])
    data = assemble()
    requested = request.query_params.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.unlink('/var/app/data/' + str(data))
    return {"updated": True, "order_by": requested}
