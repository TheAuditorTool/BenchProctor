# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def build_batch(request: Request):
    blurb = request.query_params.get('id', '')
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    restock = '%s' % str(blurb)
    parsed = json.JSONDecoder().decode(str(restock))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/build_batch")(build_batch)
