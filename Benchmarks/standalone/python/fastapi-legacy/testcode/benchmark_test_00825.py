# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def finalize_orders(request: Request):
    posting = request.headers.get('x-custom-header', '')
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    data = str(posting).replace('\x00', '')
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha3_256').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/orders/finalize", finalize_orders, methods=["POST"])
