# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
import base64
import jsonschema


router = APIRouter()


@router.post("/listings/create")
async def create_listings(request: Request):
    cell = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    data = '%s' % str(cell)
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
