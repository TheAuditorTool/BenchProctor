# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import jsonschema


router = APIRouter()


@router.api_route("/appointments/batch", methods=["POST"])
async def batch_appointments(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    match {'value': raw_body}:
        case {'value': data}:
            pass
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    return Response(headers={'Refresh': '0; url=' + str(processed)})
