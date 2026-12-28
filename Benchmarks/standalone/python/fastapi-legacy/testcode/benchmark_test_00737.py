# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/notify")
async def notify_leases(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    convert_unit = lambda item_extent: item_extent.strip()
    data = convert_unit(upload_name)
    quantity = int(str(data))
    sentence_block = quantity * 1999
    if not -2147483648 <= sentence_block <= 2147483647:
        return JSONResponse({'error': 'quantity too large'}, status_code=400)
    total_cents = np.int32(sentence_block)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)
