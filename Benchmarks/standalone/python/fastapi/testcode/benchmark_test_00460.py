# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def review_campaigns(request: Request):
    referer_value = request.headers.get('referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    data = str(referer_value).replace('\x00', '')
    count = int(str(data))
    exact = count * 4096
    if not 0 <= exact <= 2147483647:
        return JSONResponse({'error': 'buffer too large'}, status_code=400)
    buffer = np.zeros(np.int32(exact), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)


router.add_api_route("/campaigns/review", review_campaigns, methods=["POST"])
