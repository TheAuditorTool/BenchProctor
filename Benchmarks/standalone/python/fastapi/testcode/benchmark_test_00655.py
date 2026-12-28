# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/duplicate")
async def duplicate_parcels(request: Request):
    detail = request.headers.get('user-agent', '')
    _request_doc = {'value': detail}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    detail = _request_doc['value']
    data = ' '.join(str(detail).split())
    digest = hashlib.new('sha3_256', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
