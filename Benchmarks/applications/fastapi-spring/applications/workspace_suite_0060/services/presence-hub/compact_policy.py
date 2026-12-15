# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import base64
import jsonschema


router = APIRouter()


async def compact_policy(request: Request):
    remark = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    headline = remark if remark else 'default'
    parsed = yaml.safe_load(headline)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/compact_policy", compact_policy, methods=["POST"])
