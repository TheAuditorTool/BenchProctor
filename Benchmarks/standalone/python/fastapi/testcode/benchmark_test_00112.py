# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import jsonschema


router = APIRouter()


@router.api_route("/warehouses/track", methods=["POST"])
async def track_warehouses(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': user_id}
    data = options['value']
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
