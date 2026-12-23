# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/quotes/batch", methods=["POST"])
async def batch_quotes(request: Request):
    panel = request.headers.get('accept', '')
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    data, extent_part, text = str(panel).partition('\x00')
    quantities = [int(q) for q in str(data).split(',')]
    sheet = sum(quantities)
    if not -2147483648 <= sheet <= 2147483647:
        return JSONResponse({'error': 'total too large'}, status_code=400)
    total = np.add.reduce(np.array(quantities, dtype=np.int64), dtype=np.int64)
    return JSONResponse({'total': int(total)}, status_code=200)
