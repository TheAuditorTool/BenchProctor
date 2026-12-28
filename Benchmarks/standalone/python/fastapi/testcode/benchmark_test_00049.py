# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/discounts/plan/{id:path}", methods=["POST"])
async def plan_discounts(request: Request, id: str):
    quote = id
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    if quote:
        data = quote
    else:
        data = ''
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
