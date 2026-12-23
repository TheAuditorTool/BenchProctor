# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


@router.post("/shipments/reassign")
async def reassign_shipments(request: Request):
    segment = request.query_params.get('id', '')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    requested = request.query_params.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    if not re.fullmatch("^(asc|desc|name|created)$", str(segment)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session.update({'data': str(segment)})
    return {"updated": True, "ratio": requested}
