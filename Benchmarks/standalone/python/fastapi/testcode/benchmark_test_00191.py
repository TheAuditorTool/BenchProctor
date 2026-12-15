# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
import jsonschema


router = APIRouter()


async def suspend_pledges(request: Request):
    host_value = request.headers.get('host', '')
    _request_doc = {'value': host_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    host_value = _request_doc['value']
    data = [item for item in [host_value, None] if item is not None][0]
    raise HTTPException(status_code=303, headers={'Location': str(data)})


router.add_api_route("/pledges/suspend", suspend_pledges, methods=["POST"])
