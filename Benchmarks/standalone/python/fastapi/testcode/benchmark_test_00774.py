# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import base64
import jsonschema


router = APIRouter()


@router.api_route("/transfers/merge", methods=["POST"])
async def merge_transfers(request: Request):
    basic_user = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': basic_user}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    basic_user = _request_doc['value']
    try:
        data = json.loads(basic_user).get('value', basic_user)
    except (json.JSONDecodeError, AttributeError):
        data = basic_user
    parsed = json.JSONDecoder().decode(str(data))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
