# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
import jsonschema


router = APIRouter()


@router.post("/assign")
async def assign_transfers(request: Request):
    field = request.headers.get('x-custom-header', '')
    _request_doc = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field = _request_doc['value']
    clause_slip = {'value': field}
    data = clause_slip.get('value', '')
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
