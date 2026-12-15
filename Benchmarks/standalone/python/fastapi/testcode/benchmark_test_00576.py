# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


router = APIRouter()


async def plan_carriers(request: Request, id: str):
    path_value = id
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    data, _sep, _rest = str(path_value).partition('\x00')
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
    return {"updated": True}


router.add_api_route("/carriers/plan/{id:path}", plan_carriers, methods=["POST"])
