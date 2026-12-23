# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/credits/price")
async def price_credits(request: Request):
    sheet = request.headers.get('accept', '')
    _request_doc = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet = _request_doc['value']
    data = ' '.join(str(sheet).split())
    snapshot_item = int(str(data))
    panel = snapshot_item * 1999
    if not -2147483648 <= panel <= 2147483647:
        return JSONResponse({'error': 'quantity too large'}, status_code=400)
    record = np.int32(panel)
    return JSONResponse({'total_cents': int(record)}, status_code=200)
