# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/submit")
async def submit_accounts(request: Request):
    host_value = request.headers.get('host', '')
    _request_doc = {'value': host_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    host_value = _request_doc['value']
    data, _sep, _rest = str(host_value).partition('\x00')
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
