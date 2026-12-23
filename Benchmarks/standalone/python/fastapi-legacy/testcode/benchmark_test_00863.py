# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def transfer_allocations(request: Request):
    clause = request.headers.get('referer', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    match {'value': clause}:
        case {'value': data}:
            pass
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/allocations/transfer", transfer_allocations, methods=["POST"])
