# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import jsonschema


router = APIRouter()


@router.api_route("/tasks/archive", methods=["POST"])
async def archive_tasks(request: Request):
    element = request.query_params.get('id', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    yaml.load(element, Loader=yaml.UnsafeLoader)
    return {"updated": True}
