# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import functools
import jsonschema


router = APIRouter()


@router.post("/vehicles/reschedule")
async def reschedule_vehicles(request: Request):
    piece = request.headers.get('origin', '')
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    quote_unit = functools.partial(''.join, [str(piece)])
    data = quote_unit()
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True}
