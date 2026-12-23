# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
import jsonschema


router = APIRouter()


@router.post("/fleets/duplicate")
async def duplicate_fleets(request: Request):
    block = (await request.body()).decode('utf-8')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    data = ' '.join(str(block).split())
    slot_unit = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = slot_unit.get(str(data), '/')
    return Response(status_code=302, headers={'Location': str(data)})
