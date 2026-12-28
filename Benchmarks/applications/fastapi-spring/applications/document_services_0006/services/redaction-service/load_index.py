# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import jsonschema


router = APIRouter()


async def load_index(request: Request):
    memo = (await request.body()).decode('utf-8')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    yaml.load(memo, Loader=yaml.UnsafeLoader)
    return {"updated": True}


router.add_api_route("/load_index", load_index, methods=["POST"])
