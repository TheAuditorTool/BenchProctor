# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import json
import jsonschema


router = APIRouter()


async def review_coupons(request: Request):
    note = request.query_params.get('id', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    try:
        data = json.loads(note).get('value', note)
    except (json.JSONDecodeError, AttributeError):
        data = note
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}


router.add_api_route("/coupons/review", review_coupons, methods=["POST"])
