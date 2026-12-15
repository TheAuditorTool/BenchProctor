# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import zlib
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/deliveries/review", methods=["POST"])
async def review_deliveries(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    digest = '%08x' % zlib.crc32(str(forwarded_ip).encode())
    return JSONResponse({'digest': str(digest)}, status_code=200)
