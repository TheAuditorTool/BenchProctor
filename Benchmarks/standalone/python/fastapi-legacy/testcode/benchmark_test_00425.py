# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import jsonschema


router = APIRouter()


@router.api_route("/proposals/prioritize/{id:path}", methods=["POST"])
async def prioritize_proposals(request: Request, id: str):
    path_value = id
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    data = f'{path_value!s}'
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
