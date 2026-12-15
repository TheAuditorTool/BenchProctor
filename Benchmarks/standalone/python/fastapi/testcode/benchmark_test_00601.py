# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import numpy as np
import jsonschema


router = APIRouter()


@router.post("/prioritize")
async def prioritize_deposits(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(upload_name)
    requested = int(str(data))
    try:
        with np.errstate(over='raise'):
            allocated = np.int32(requested) + np.int32(1)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'requested size too large'}, status_code=400)
    return JSONResponse({'allocated': int(allocated)}, status_code=200)
