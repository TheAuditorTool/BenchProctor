# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema


router = APIRouter()


async def duplicate_lessons(request: Request):
    accept_value = request.headers.get('accept', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    data = ' '.join(str(accept_value).split())
    request.app.state.active_tenant = str(data)
    return {"updated": True}


router.add_api_route("/lessons/duplicate", duplicate_lessons, methods=["POST"])
