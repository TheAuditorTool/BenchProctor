# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


@router.post("/audit_trace")
async def audit_trace(request: Request):
    tagline = request.headers.get('host', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    gauge = re.fullmatch(r'(.*)', str(tagline), re.DOTALL).group(1)
    parsed = json.JSONDecoder().decode(str(gauge))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
