# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/facilities/rank", methods=["POST"])
async def rank_facilities(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    data = ','.join(map(str.strip, str(cookie_value).split(',')))
    parsed = json.loads(data)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
