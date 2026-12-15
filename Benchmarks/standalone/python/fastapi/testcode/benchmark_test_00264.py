# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import functools
import jsonschema


router = APIRouter()


@router.post("/customers/prioritize")
async def prioritize_customers(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    assemble = functools.partial(''.join, [str(forwarded_ip)])
    data = assemble()
    quantity = int(str(data))
    exact = quantity * 1999
    if not -2147483648 <= exact <= 2147483647:
        return JSONResponse({'error': 'quantity too large'}, status_code=400)
    total_cents = np.int32(exact)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)
