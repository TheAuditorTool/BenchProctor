# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/plan/{id:path}")
async def plan_warehouses(request: Request, id: str):
    posting = id
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    data = f'{posting!s}'
    digest = hashlib.new('sha256', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
