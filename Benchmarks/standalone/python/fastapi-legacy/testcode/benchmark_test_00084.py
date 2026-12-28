# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/confirm")
async def confirm_seasons(request: Request):
    requested = request.query_params.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    record = request.headers.get('accept', '')
    _request_doc = {'value': record}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    record = _request_doc['value']
    match {'value': record}:
        case {'value': data}:
            pass
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True, "ratio": requested}
