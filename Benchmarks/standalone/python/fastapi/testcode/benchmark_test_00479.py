# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import jsonschema


router = APIRouter()


@router.api_route("/events/merge", methods=["POST"])
async def merge_events(request: Request):
    accept_value = request.headers.get('accept', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    try:
        data = json.loads(accept_value).get('value', accept_value)
    except (json.JSONDecodeError, AttributeError):
        data = accept_value
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True}
