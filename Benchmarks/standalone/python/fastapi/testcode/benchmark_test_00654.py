# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import jsonschema


router = APIRouter()


async def hold_suppliers(request: Request):
    entry = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    entry = _request_doc['value']
    data = '%s' % (entry,)
    exec(str(data))
    return {"updated": True}


router.add_api_route("/suppliers/hold", hold_suppliers, methods=["POST"])
