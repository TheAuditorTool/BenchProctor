# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import json
import jsonschema


router = APIRouter()


@router.api_route("/subscriptions/reopen", methods=["POST"])
async def reopen_subscriptions(request: Request):
    fragment = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    sample_unit = {'value': fragment}
    data = sample_unit.get('value', '')
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
