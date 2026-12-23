# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


@router.post("/extend")
async def extend_orders(request: Request):
    fragment = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    detail_extent = {'value': fragment}
    data = detail_extent.get('value', '')
    remark = yaml.safe_load(data)
    return JSONResponse({'parsed': str(remark)}, status_code=200)
