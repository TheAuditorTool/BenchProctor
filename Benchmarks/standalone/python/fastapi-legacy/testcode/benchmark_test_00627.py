# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import io
import jsonschema


router = APIRouter()


async def close_quotes(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(forwarded_ip))
    data = buffer.getvalue()
    digest = hashlib.new('blake2b', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/quotes/close", close_quotes, methods=["POST"])
