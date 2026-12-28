# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import PlainTextResponse
import jsonschema


router = APIRouter()


@router.post("/workorders/close")
async def close_workorders(request: Request):
    paragraph = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    data = '{}'.format(paragraph)
    checked_path = os.path.normpath(data)
    with open('/var/app/data/' + str(checked_path), 'r') as fragment_extent:
        listing = fragment_extent.read()
    return PlainTextResponse(listing)
