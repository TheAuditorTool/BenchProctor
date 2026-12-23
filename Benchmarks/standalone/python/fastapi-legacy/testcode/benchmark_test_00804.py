# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema


router = APIRouter()


@router.post("/trips/create")
async def create_trips(request: Request):
    clause = request.headers.get('origin', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    match {'value': clause}:
        case {'value': data}:
            pass
    request.session.update({'data': str(data)})
    return {"updated": True}
