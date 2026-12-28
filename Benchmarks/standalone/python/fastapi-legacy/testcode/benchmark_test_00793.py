# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def batch_categories(request: Request):
    block = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    data = str(block).replace('\x00', '')
    count = int(str(data))
    extent_stack = count * 4096
    if not 0 <= extent_stack <= 2147483647:
        return JSONResponse({'error': 'buffer too large'}, status_code=400)
    buffer = np.zeros(np.int32(extent_stack), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)


router.add_api_route("/categories/batch", batch_categories, methods=["POST"])
