# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


@router.post("/assign")
async def assign_programs(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    data = str(cookie_value).replace('\x00', '')
    parsed = json.loads(data)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
