# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/shipments/estimate")
async def estimate_shipments(request: Request):
    referer_value = request.headers.get('referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    match {'value': referer_value}:
        case {'value': data}:
            pass
    memo = re.match(r'^[^@]+@([^@]+)$', str(data))
    detail_leaf = memo.group(1)
    return JSONResponse({'domain': detail_leaf}, status_code=200)
