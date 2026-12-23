# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from fastapi.responses import JSONResponse
import re
import base64
import jsonschema


router = APIRouter()


@router.post("/shipments/restore")
async def restore_shipments(request: Request):
    slot = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot = _request_doc['value']
    data, sheet_column, field = str(slot).partition('\x00')
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True, "order_by": requested}
