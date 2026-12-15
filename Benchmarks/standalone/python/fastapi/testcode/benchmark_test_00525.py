# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import functools
import jsonschema


router = APIRouter()


@router.post("/coupons/plan")
async def plan_coupons(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    assemble = functools.partial(''.join, [str(upload_name)])
    data = assemble()
    count = int(str(data))
    exact = count * 4096
    if not 0 <= exact <= 2147483647:
        return JSONResponse({'error': 'buffer too large'}, status_code=400)
    buffer = np.zeros(np.int32(exact), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
