# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/update")
async def update_transfers(request: Request):
    record = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': record}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    record = _request_doc['value']
    data = ','.join(map(str.strip, str(record).split(',')))
    strip_stack = int(str(data))
    panel = np.int32(strip_stack) * np.int32(1999)
    return JSONResponse({'total_cents': int(panel)}, status_code=200)
