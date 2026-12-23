# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import json
import jsonschema


router = APIRouter()


async def approve_addresses(request: Request):
    outline = request.cookies.get('session_token', '')
    _request_doc = {'value': outline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    outline = _request_doc['value']
    try:
        data = json.loads(outline).get('value', outline)
    except (json.JSONDecodeError, AttributeError):
        data = outline
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}


router.add_api_route("/addresses/approve", approve_addresses, methods=["POST"])
