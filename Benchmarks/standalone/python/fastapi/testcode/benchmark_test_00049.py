# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/payouts/suspend")
async def suspend_payouts(request: Request):
    ua_value = request.headers.get('user-agent', '')
    _request_doc = {'value': ua_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    ua_value = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(ua_value)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
