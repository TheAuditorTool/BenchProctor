# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema


router = APIRouter()


@router.post("/rate")
async def rate_departments(request: Request):
    extent_item = request.headers.get('x-custom-header', '')
    _request_doc = {'value': extent_item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent_item = _request_doc['value']
    def values(item):
        yield item
    data = next(values(extent_item))
    eval(str(data))
    return {"updated": True}
